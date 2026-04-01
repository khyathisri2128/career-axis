// backend/controllers/userController.js
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorMiddleware');
const mongoose = require('mongoose');
const { GridFSBucket } = require('mongodb');
const { Readable } = require('stream');

/* ─── GridFS helpers ─────────────────────────────────────── */
const streamToGridFS = (buffer, filename, bucketName, contentType) =>
    new Promise((resolve, reject) => {
        const db = mongoose.connection.db;
        if (!db) return reject(new Error('Database connection not ready'));
        const bucket = new GridFSBucket(db, { bucketName });
        const uploadStream = bucket.openUploadStream(filename, { contentType });
        const readable = Readable.from(buffer);
        readable.pipe(uploadStream);
        uploadStream.on('finish', resolve);
        uploadStream.on('error', reject);
    });

const deleteFromGridFS = async (filename, bucketName) => {
    try {
        const db = mongoose.connection.db;
        if (!db) return;
        const bucket = new GridFSBucket(db, { bucketName });
        const files = await bucket.find({ filename }).toArray();
        for (const f of files) await bucket.delete(f._id);
    } catch (err) {
        console.log(`GridFS delete error [${bucketName}/${filename}]:`, err.message);
    }
};

/* ─── Profile ────────────────────────────────────────────── */

// GET /api/users/me
exports.getMyProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) { res.status(404); throw new Error('User not found'); }
    res.json(user);
});

// PUT /api/users/me
exports.updateProfile = asyncHandler(async (req, res) => {
    const {
        name, phone, location, headline, bio, skills, experience,
        companyName, companyWebsite, companyDescription,
        education, socialLinks
    } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) { res.status(404); throw new Error('User not found'); }

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (location !== undefined) user.location = location;
    if (headline !== undefined) user.headline = headline;
    if (bio !== undefined) user.bio = bio;
    if (skills !== undefined)
        user.skills = Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim()).filter(Boolean);
    if (experience !== undefined) user.experience = Number(experience);
    if (companyName !== undefined) user.companyName = companyName;
    if (companyWebsite !== undefined) user.companyWebsite = companyWebsite;
    if (companyDescription !== undefined) user.companyDescription = companyDescription;
    if (education !== undefined)
        user.education = typeof education === 'string' ? JSON.parse(education) : education;
    if (socialLinks !== undefined) {
        const links = typeof socialLinks === 'string' ? JSON.parse(socialLinks) : socialLinks;
        user.socialLinks = {
            linkedin: links.linkedin || user.socialLinks?.linkedin || '',
            github: links.github || user.socialLinks?.github || '',
            portfolio: links.portfolio || user.socialLinks?.portfolio || ''
        };
    }

    try {
        await user.save();
    } catch (err) {
        console.error('Update Profile Save Error:', err.message);
        res.status(400); throw new Error(err.message || 'Validation failed');
    }

    const updated = await User.findById(req.user.id).select('-password');
    res.json({ msg: 'Profile updated', user: updated });
});

/* ─── Avatar ─────────────────────────────────────────────── */

// POST /api/users/me/avatar
exports.uploadAvatar = asyncHandler(async (req, res) => {
    if (!req.file) { res.status(400); throw new Error('No file uploaded'); }

    const user = await User.findById(req.user.id);
    if (!user) { res.status(404); throw new Error('User not found'); }

    // Delete old avatar from GridFS
    if (user.avatar) await deleteFromGridFS(user.avatar, 'avatars');

    const filename = `avatar_${req.user.id}_${Date.now()}_${req.file.originalname}`;
    await streamToGridFS(req.file.buffer, filename, 'avatars', req.file.mimetype);

    user.avatar = filename;
    await user.save();
    res.json({ msg: 'Avatar uploaded', avatar: filename });
});

// DELETE /api/users/me/avatar
exports.deleteAvatar = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) { res.status(404); throw new Error('User not found'); }
    if (!user.avatar) { res.status(400); throw new Error('No avatar to delete'); }

    await deleteFromGridFS(user.avatar, 'avatars');
    user.avatar = null;
    await user.save();
    res.json({ msg: 'Avatar removed' });
});

/* ─── Resume ─────────────────────────────────────────────── */

// POST /api/users/me/resume
exports.uploadResume = asyncHandler(async (req, res) => {
    if (!req.file) { res.status(400); throw new Error('No file uploaded'); }

    const user = await User.findById(req.user.id);
    if (!user) { res.status(404); throw new Error('User not found'); }

    // Delete old resume from GridFS
    if (user.resumeFileId) await deleteFromGridFS(user.resumeFileId, 'resumes');

    const filename = `resume_${req.user.id}_${Date.now()}_${req.file.originalname}`;
    await streamToGridFS(req.file.buffer, filename, 'resumes', 'application/pdf');

    user.resumeFileId = filename;
    await user.save();
    res.json({ msg: 'Resume uploaded', resumeFileId: filename });
});

// DELETE /api/users/me/resume
exports.deleteResume = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) { res.status(404); throw new Error('User not found'); }
    if (!user.resumeFileId) { res.status(400); throw new Error('No resume to delete'); }

    await deleteFromGridFS(user.resumeFileId, 'resumes');
    user.resumeFileId = null;
    await user.save();
    res.json({ msg: 'Resume deleted' });
});

/* ─── Seekers (Recruiter/Admin) ──────────────────────────── */

// GET /api/users/seekers
exports.getAllSeekers = asyncHandler(async (req, res) => {
    const { search, skills, location, page = 1, limit = 20 } = req.query;
    let query = { role: 'jobseeker' };
    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { headline: { $regex: search, $options: 'i' } }
        ];
    }
    if (skills) {
        const arr = skills.split(',').map(s => s.trim());
        query.skills = { $in: arr.map(s => new RegExp(s, 'i')) };
    }
    if (location) query.location = { $regex: location, $options: 'i' };

    const skip = (Number(page) - 1) * Number(limit);
    const [seekers, total] = await Promise.all([
        User.find(query).select('-password').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
        User.countDocuments(query)
    ]);
    res.json({ seekers, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

// GET /api/users/seekers/:id
exports.getSeekerProfile = asyncHandler(async (req, res) => {
    const seeker = await User.findOne({ _id: req.params.id, role: 'jobseeker' }).select('-password');
    if (!seeker) { res.status(404); throw new Error('Seeker not found'); }
    res.json(seeker);
});