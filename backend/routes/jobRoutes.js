// backend/routes/jobRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getJobs, getJobById, applyJob, getApplications,
    updateApplicationStatus, createJob, updateJob, deleteJob,
    getMyJobs, getMyApplications, sendRecruiterEmail
} = require('../controllers/jobController');

// Public
router.get('/', getJobs);
router.get('/:id', getJobById);

// Job Seeker
router.post('/apply', protect, authorize('jobseeker'), applyJob);
router.get('/my/applications', protect, authorize('jobseeker'), getMyApplications);

// Recruiter
router.post('/', protect, authorize('recruiter'), createJob);
router.put('/:id', protect, authorize('recruiter', 'admin'), updateJob);
router.delete('/:id', protect, authorize('recruiter', 'admin'), deleteJob);
router.get('/my/jobs', protect, authorize('recruiter'), getMyJobs);
router.get('/applications/:jobId', protect, authorize('recruiter', 'admin'), getApplications);
router.patch('/applications/:appId/status', protect, authorize('recruiter', 'admin'), updateApplicationStatus);
router.post('/applications/:appId/email', protect, authorize('recruiter', 'admin'), sendRecruiterEmail);

module.exports = router;