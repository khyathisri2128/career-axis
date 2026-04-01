// backend/controllers/jobController.js
const Job = require('../models/Jobs');
const Application = require('../models/Application');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorMiddleware');
const Notification = require('../models/Notification');
const { sendJobMatchEmail, sendApplicationReceivedEmail, sendCustomStatusEmail, sendAppStatusEmail } = require('../utils/email');

// GET /api/jobs  (public, with filters)
exports.getJobs = asyncHandler(async (req, res) => {
    const { search, location, type, workMode, experienceLevel, skills, page = 1, limit = 12 } = req.query;
    let query = { status: 'active' };

    if (search) {
        query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { company: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { skills: { $in: [new RegExp(search, 'i')] } }
        ];
    }
    if (location) query.location = { $regex: location, $options: 'i' };
    if (type) query.type = type;
    if (workMode) query.workMode = workMode;
    if (experienceLevel) query.experienceLevel = experienceLevel;
    if (skills) {
        const skillArr = skills.split(',').map(s => s.trim());
        query.skills = { $in: skillArr.map(s => new RegExp(s, 'i')) };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [jobs, total] = await Promise.all([
        Job.find(query)
            .populate('postedBy', 'name companyName avatar')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit)),
        Job.countDocuments(query)
    ]);

    res.json({ jobs, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

// GET /api/jobs/:id  (public)
exports.getJobById = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name companyName avatar companyWebsite bio');
    if (!job) { res.status(404); throw new Error('Job not found'); }
    res.json(job);
});

// GET /api/jobs/my/jobs  (recruiter)
exports.getMyJobs = asyncHandler(async (req, res) => {
    const jobs = await Job.find({ postedBy: req.user.id }).sort({ createdAt: -1 });
    // Add applicant count for each job
    const jobsWithCounts = await Promise.all(jobs.map(async job => {
        const count = await Application.countDocuments({ jobId: job._id });
        return { ...job.toObject(), applicantCount: count };
    }));
    res.json(jobsWithCounts);
});

// POST /api/jobs/apply  (jobseeker)
exports.applyJob = asyncHandler(async (req, res) => {
    const { jobId, coverLetter } = req.body;
    const userId = req.user.id;

    if (!jobId) { res.status(400); throw new Error('Job ID is required'); }

    const job = await Job.findById(jobId);
    if (!job) { res.status(404); throw new Error('Job not found'); }
    if (job.status === 'closed') { res.status(400); throw new Error('This job is no longer accepting applications'); }

    const existing = await Application.findOne({ jobId, userId });
    if (existing) { res.status(400); throw new Error('You have already applied for this job'); }

    const application = new Application({ jobId, userId, coverLetter });
    await application.save();

    job.applicantCount = (job.applicantCount || 0) + 1;
    await job.save();

    // Async notify recruiter
    User.findById(job.postedBy).then(recruiter => {
        User.findById(userId).then(applicant => {
            if (recruiter && applicant) {
                // Notify via DB
                Notification.create({
                    userId: recruiter._id,
                    type: 'new_application',
                    title: 'New Job Application',
                    message: `${applicant.name} applied for ${job.title}`,
                    jobId: job._id,
                    applicationId: application._id,
                    senderId: applicant._id
                }).catch(err => console.error('Failed to create DB notification:', err));
                
                // Notify via Email
                sendApplicationReceivedEmail(recruiter.email, recruiter.name, applicant.name, job.title, job._id).catch(err => console.error('Failed to send application email:', err));
            }
        });
    }).catch(err => console.error('Error in application email hook:', err));

    res.json({ msg: 'Application submitted successfully!' });
});

// GET /api/jobs/my/applications  (jobseeker)
exports.getMyApplications = asyncHandler(async (req, res) => {
    const applications = await Application.find({ userId: req.user.id })
        .populate({ path: 'jobId', populate: { path: 'postedBy', select: 'name companyName avatar' } })
        .sort({ appliedAt: -1 });
    res.json(applications);
});

// GET /api/jobs/applications/:jobId  (recruiter/admin)
exports.getApplications = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.jobId);
    if (!job) { res.status(404); throw new Error('Job not found'); }
    if (req.user.role !== 'admin' && job.postedBy.toString() !== req.user.id) {
        res.status(403); throw new Error('Not authorized to view these applications');
    }
    const applications = await Application.find({ jobId: req.params.jobId })
        .populate('userId', 'name email avatar skills experience resumeFileId location headline')
        .sort({ appliedAt: -1 });
    res.json(applications);
});

// PATCH /api/jobs/applications/:appId/status  (recruiter/admin)
exports.updateApplicationStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const validStatuses = ['pending', 'shortlisted', 'rejected', 'hired'];
    if (!validStatuses.includes(status)) { res.status(400); throw new Error('Invalid status'); }

    const app = await Application.findById(req.params.appId);
    if (!app) { res.status(404); throw new Error('Application not found'); }

    if (req.user.role !== 'admin') {
        const job = await Job.findById(app.jobId);
        if (!job || job.postedBy.toString() !== req.user.id) {
            res.status(403); throw new Error('Not authorized');
        }
    }

    app.status = status;
    await app.save();

    // Notify Applicant asynchronously via DB and Email (if not pending)
    if (status !== 'pending') {
        const [job, applicant] = await Promise.all([
            Job.findById(app.jobId).select('title company'),
            User.findById(app.userId).select('name email')
        ]);
        if (job && applicant) {
            Notification.create({
                userId: applicant._id,
                type: 'application_status',
                title: 'Application Update',
                message: `Your application for ${job.title} at ${job.company} was marked as ${status}`,
                jobId: job._id,
                applicationId: app._id,
                senderId: req.user.id
            }).catch(e => console.error('Failed creating status notification:', e));

            sendAppStatusEmail(applicant.email, applicant.name, job.title, job.company, status)
                .catch(e => console.error('Failed sending status email:', e));
        }
    }

    res.json({ msg: 'Application status updated', status });
});

// POST /api/jobs  (recruiter)
exports.createJob = asyncHandler(async (req, res) => {
    const { title, description, location, salary, type, workMode, experienceLevel, skills, tags, deadline } = req.body;
    if (!title || !description || !location || !type) {
        res.status(400); throw new Error('Please fill all required fields');
    }

    // Get recruiter's company name
    const recruiter = await User.findById(req.user.id).select('companyName');

    const job = new Job({
        title, description, location,
        salary: salary || 'Not disclosed',
        type, workMode, experienceLevel,
        skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s => s.trim()) : []),
        tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : []),
        deadline: deadline || null,
        company: recruiter?.companyName || '',
        postedBy: req.user.id
    });

    await job.save();

    // Async notify matching seekers
    if (job.skills && job.skills.length > 0) {
        User.find({ role: 'jobseeker', skills: { $in: job.skills.map(s => new RegExp(s, 'i')) } })
            .then(users => {
                users.forEach(u => {
                    // Create DB Notification
                    Notification.create({
                        userId: u._id,
                        type: 'job_match',
                        title: 'New Matched Job',
                        message: `${job.company} posted a job matching your skills: ${job.title}`,
                        jobId: job._id,
                        senderId: req.user.id
                    }).catch(e => console.error('Failed job match notification:', e));

                    // Send Email
                    sendJobMatchEmail(u.email, u.name, job.title, job.company, job._id).catch(err => console.error('Failed to send job match email:', err));
                });
            })
            .catch(err => console.error('Error in job match hook:', err));
    }

    res.status(201).json(job);
});

// PUT /api/jobs/:id  (recruiter/admin)
exports.updateJob = asyncHandler(async (req, res) => {
    let job = await Job.findById(req.params.id);
    if (!job) { res.status(404); throw new Error('Job not found'); }
    if (req.user.role !== 'admin' && job.postedBy.toString() !== req.user.id) {
        res.status(403); throw new Error('Not authorized to edit this job');
    }

    const { title, description, location, salary, type, workMode, experienceLevel, skills, tags, deadline, status } = req.body;
    const updates = {
        title, description, location, salary, type, workMode, experienceLevel, status, deadline,
        skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s => s.trim()) : job.skills),
        tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : job.tags)
    };
    // Remove undefined fields
    Object.keys(updates).forEach(k => updates[k] === undefined && delete updates[k]);

    job = await Job.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(job);
});

// DELETE /api/jobs/:id  (recruiter/admin)
exports.deleteJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (!job) { res.status(404); throw new Error('Job not found'); }
    if (req.user.role !== 'admin' && job.postedBy.toString() !== req.user.id) {
        res.status(403); throw new Error('Not authorized to delete this job');
    }

    await Job.findByIdAndDelete(req.params.id);
    await Application.deleteMany({ jobId: req.params.id });
    res.json({ msg: 'Job deleted successfully' });
});

// POST /api/jobs/applications/:appId/email  (recruiter/admin)
exports.sendRecruiterEmail = asyncHandler(async (req, res) => {
    const { subject, message } = req.body;
    if (!subject || !message) { res.status(400); throw new Error('Subject and message are required'); }

    const app = await Application.findById(req.params.appId).populate('userId', 'email name').populate('jobId', 'title company postedBy');
    if (!app) { res.status(404); throw new Error('Application not found'); }

    if (req.user.role !== 'admin' && app.jobId.postedBy.toString() !== req.user.id) {
        res.status(403); throw new Error('Not authorized to send email for this application');
    }

    try {
        await sendCustomStatusEmail(app.userId.email, app.userId.name, app.jobId.title, app.jobId.company, subject, message);
        res.json({ msg: 'Email sent successfully' });
    } catch (err) {
        console.error('Failed to send recruiter email:', err);
        res.status(500); throw new Error('Failed to send email');
    }
});