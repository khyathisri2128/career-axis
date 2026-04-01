// backend/controllers/authController.js
const User = require('../models/User');
const TempUser = require('../models/TempUser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { sendOTPEmail } = require('../utils/email');

// Generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// POST /api/auth/register
exports.register = asyncHandler(async (req, res) => {
    const { name, email, password, role, companyName, companyWebsite, skills, experience } = req.body;

    if (!name || !email || !password || !role) {
        res.status(400); throw new Error('Please provide all required fields');
    }
    if (!['recruiter', 'jobseeker'].includes(role)) {
        res.status(400); throw new Error('Invalid role. Must be recruiter or jobseeker');
    }

    // Check if already a verified user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        res.status(400); throw new Error('An account with this email already exists');
    }

    // Upsert TempUser (allow re-register to get a fresh OTP)
    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await TempUser.findOneAndUpdate(
        { email },
        { name, email, password: hashedPassword, role, companyName, companyWebsite,
          skills: skills || [], experience: experience || 0, otp, otpExpiry },
        { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Send OTP email
    try {
        await sendOTPEmail(email, name, otp);
    } catch (emailErr) {
        console.error('Email send error:', emailErr.message);
        // Don't fail registration if email fails — log and continue
    }

    res.status(201).json({ msg: 'Registration successful. Please check your email for the OTP.' });
});

// POST /api/auth/verify
exports.verifyUser = asyncHandler(async (req, res) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
        res.status(400); throw new Error('Email and OTP are required');
    }

    const tempUser = await TempUser.findOne({ email });
    if (!tempUser) {
        res.status(404); throw new Error('No pending registration found. Please register again.');
    }

    if (tempUser.otp !== otp.toString()) {
        res.status(400); throw new Error('Invalid OTP. Please try again.');
    }
    if (new Date() > tempUser.otpExpiry) {
        res.status(400); throw new Error('OTP has expired. Please register again to get a new OTP.');
    }

    // Create verified user
    const newUser = new User({
        name: tempUser.name,
        email: tempUser.email,
        password: tempUser.password,
        role: tempUser.role,
        companyName: tempUser.companyName || '',
        companyWebsite: tempUser.companyWebsite || '',
        skills: tempUser.skills || [],
        experience: tempUser.experience || 0,
        isVerified: true
    });

    await newUser.save();
    await TempUser.deleteOne({ _id: tempUser._id });

    const token = jwt.sign(
        { id: newUser._id, role: newUser.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
        msg: 'Email verified successfully! Welcome to CareerAxis.',
        user: { id: newUser._id, name: newUser.name, role: newUser.role, email: newUser.email }
    });
});

// POST /api/auth/resend-otp
exports.resendOTP = asyncHandler(async (req, res) => {
    const { email } = req.body;
    const tempUser = await TempUser.findOne({ email });

    if (!tempUser) {
        res.status(404); throw new Error('No pending registration found. Please register first.');
    }

    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    tempUser.otp = otp;
    tempUser.otpExpiry = otpExpiry;
    await tempUser.save();

    try {
        await sendOTPEmail(email, tempUser.name, otp);
    } catch (err) {
        console.error('Resend OTP email error:', err.message);
    }

    res.json({ msg: 'A new OTP has been sent to your email.' });
});

// POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400); throw new Error('Email and password are required');
    }

    const user = await User.findOne({ email });
    if (!user) {
        res.status(401); throw new Error('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        res.status(401); throw new Error('Invalid email or password');
    }

    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
        msg: 'Login successful',
        user: {
            id: user._id,
            name: user.name,
            role: user.role,
            email: user.email,
            avatar: user.avatar,
            headline: user.headline,
            companyName: user.companyName
        }
    });
});

// POST /api/auth/logout
exports.logout = asyncHandler(async (req, res) => {
    res.cookie('token', '', {
        httpOnly: true,
        expires: new Date(0),
        sameSite: 'lax'
    });
    res.json({ msg: 'Logged out successfully' });
});

// POST /api/auth/forgot-password
exports.forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;
    if (!email) {
        res.status(400); throw new Error('Email is required');
    }

    const user = await User.findOne({ email });
    if (!user) {
        // To prevent account enumeration, we return a success-like message even if user not found
        return res.json({ msg: 'If an account exists with this email, a reset code has been sent.' });
    }

    const otp = generateOTP();
    user.resetPasswordOTP = otp;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    await user.save();

    try {
        const { sendForgotPasswordEmail } = require('../utils/email');
        await sendForgotPasswordEmail(email, user.name, otp);
    } catch (err) {
        console.error('Forgot password email error:', err.message);
    }

    res.json({ msg: 'A password reset code has been sent to your email.' });
});

// POST /api/auth/reset-password
exports.resetPassword = asyncHandler(async (req, res) => {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
        res.status(400); throw new Error('All fields are required');
    }

    const user = await User.findOne({ 
        email,
        resetPasswordOTP: otp,
        resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
        res.status(400); throw new Error('Invalid or expired reset code');
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    
    // Clear reset fields
    user.resetPasswordOTP = null;
    user.resetPasswordExpires = null;
    
    await user.save();

    res.json({ msg: 'Password reset successful. You can now log in with your new password.' });
});