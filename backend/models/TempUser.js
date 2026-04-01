const mongoose = require('mongoose');

const tempUserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['recruiter', 'jobseeker'], required: true },
    // Recruiter fields
    companyName: String,
    companyWebsite: String,
    // Seeker fields
    skills: [String],
    experience: Number,
    // OTP Verification
    otp: { type: String, required: true },
    otpExpiry: { type: Date, required: true },
    // Auto-delete after 15 minutes
    createdAt: { type: Date, default: Date.now, expires: 900 }
});

module.exports = mongoose.model('TempUser', tempUserSchema);