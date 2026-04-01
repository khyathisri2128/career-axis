// backend/controllers/adminController.js
const User = require('../models/User');
const Job = require('../models/Jobs');
const Application = require('../models/Application');
const { asyncHandler } = require('../middleware/errorMiddleware');

// GET /api/admin/stats
exports.getStats = asyncHandler(async (req, res) => {
    const [totalUsers, totalJobs, totalApplications, recentUsers, recentJobs] = await Promise.all([
        User.countDocuments(),
        Job.countDocuments(),
        Application.countDocuments(),
        User.find().select('-password').sort({ createdAt: -1 }).limit(5),
        Job.find().populate('postedBy', 'name companyName').sort({ createdAt: -1 }).limit(5)
    ]);

    const roleBreakdown = await User.aggregate([
        { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    res.json({
        totalUsers, totalJobs, totalApplications,
        roleBreakdown, recentUsers, recentJobs
    });
});

// GET /api/admin/users
exports.getAllUsers = asyncHandler(async (req, res) => {
    const { role, search, page = 1, limit = 20 } = req.query;
    let query = {};
    if (role) query.role = role;
    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } }
        ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [users, total] = await Promise.all([
        User.find(query).select('-password').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
        User.countDocuments(query)
    ]);

    res.json({ users, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

// DELETE /api/admin/users/:id
exports.deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) { res.status(404); throw new Error('User not found'); }
    if (user.role === 'admin') { res.status(403); throw new Error('Cannot delete admin accounts'); }

    await User.findByIdAndDelete(req.params.id);
    // Also clean up their jobs and applications
    await Job.deleteMany({ postedBy: req.params.id });
    await Application.deleteMany({ userId: req.params.id });

    res.json({ msg: `User ${user.name} deleted successfully` });
});

// GET /api/admin/jobs
exports.getAllJobs = asyncHandler(async (req, res) => {
    const { status, search, page = 1, limit = 20 } = req.query;
    let query = {};
    if (status) query.status = status;
    if (search) query.$text = { $search: search };

    const skip = (Number(page) - 1) * Number(limit);
    const [jobs, total] = await Promise.all([
        Job.find(query).populate('postedBy', 'name companyName email').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
        Job.countDocuments(query)
    ]);

    res.json({ jobs, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

// DELETE /api/admin/jobs/:id
exports.deleteAnyJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (!job) { res.status(404); throw new Error('Job not found'); }

    await Job.findByIdAndDelete(req.params.id);
    await Application.deleteMany({ jobId: req.params.id });

    res.json({ msg: 'Job deleted successfully' });
});

// PATCH /api/admin/jobs/:id/status
exports.updateJobStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const job = await Job.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!job) { res.status(404); throw new Error('Job not found'); }
    res.json({ msg: 'Job status updated', job });
});
