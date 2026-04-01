// backend/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getStats, getAllUsers, deleteUser,
    getAllJobs, deleteAnyJob, updateJobStatus
} = require('../controllers/adminController');

// All admin routes require admin role
router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/jobs', getAllJobs);
router.delete('/jobs/:id', deleteAnyJob);
router.patch('/jobs/:id/status', updateJobStatus);

module.exports = router;
