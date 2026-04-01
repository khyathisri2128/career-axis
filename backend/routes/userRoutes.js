// backend/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getMyProfile, updateProfile, uploadAvatar, deleteAvatar,
    uploadResume, deleteResume, getAllSeekers, getSeekerProfile
} = require('../controllers/userController');
const { uploadAvatar: avatarUpload, uploadResume: resumeUpload } = require('../utils/upload');

// Own profile
router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateProfile);
router.post('/me/avatar', protect, avatarUpload.single('avatar'), uploadAvatar);
router.delete('/me/avatar', protect, deleteAvatar);
router.post('/me/resume', protect, resumeUpload.single('resume'), uploadResume);
router.delete('/me/resume', protect, deleteResume);

// Seeker browse (recruiter/admin)
router.get('/seekers', protect, authorize('recruiter', 'admin'), getAllSeekers);
router.get('/seekers/:id', protect, authorize('recruiter', 'admin'), getSeekerProfile);

module.exports = router;