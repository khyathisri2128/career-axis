// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, verifyUser, resendOTP, login, logout, forgotPassword, resetPassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/verify', verifyUser);
router.post('/resend-otp', resendOTP);
router.post('/login', login);
router.post('/logout', protect, logout);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', protect, async (req, res) => {
    const User = require('../models/User');
    const user = await User.findById(req.user.id).select('-password');
    res.json({ user });
});

module.exports = router;