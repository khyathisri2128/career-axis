const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
    degree: String,
    institution: String,
    fieldOfStudy: String,
    startYear: Number,
    endYear: Number
}, { _id: false });

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'recruiter', 'jobseeker'], required: true },

    // Profile basics
    avatar: { type: String, default: null },       // GridFS filename
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    headline: { type: String, default: '' },       // e.g. "Senior React Developer"
    bio: { type: String, default: '' },

    // Social links
    socialLinks: {
        linkedin: { type: String, default: '' },
        github: { type: String, default: '' },
        portfolio: { type: String, default: '' }
    },

    // Job Seeker specific
    skills: [String],
    experience: { type: Number, default: 0 },
    education: [educationSchema],
    resumeFileId: { type: String, default: null }, // GridFS filename

    // Recruiter specific
    companyName: { type: String, default: '' },
    companyWebsite: { type: String, default: '' },
    companyDescription: { type: String, default: '' },

    isVerified: { type: Boolean, default: true },
    resetPasswordOTP: { type: String, default: null },
    resetPasswordExpires: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);