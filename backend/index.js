// backend/index.js
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { GridFSBucket } = require('mongodb');

// Routes
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// DB Connection + GridFS Bucket init
let avatarBucket, resumeBucket;

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('MongoDB Connected');
        const db = mongoose.connection.db;
        avatarBucket = new GridFSBucket(db, { bucketName: 'avatars' });
        resumeBucket = new GridFSBucket(db, { bucketName: 'resumes' });
        console.log('GridFS Buckets ready');
    })
    .catch(err => console.log('MongoDB Error:', err.message));

// Middleware
app.use(cors({
    origin: [process.env.FRONTEND_URL, 'http://localhost:5173', 'http://localhost:3000'].filter(Boolean),
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);

// ─── GridFS File Serving ────────────────────────────────────────────
app.get('/api/files/avatar/:filename', async (req, res) => {
    if (!avatarBucket) return res.status(503).json({ msg: 'Storage not ready' });
    try {
        const files = await avatarBucket.find({ filename: req.params.filename }).toArray();
        if (!files || files.length === 0) return res.status(404).json({ msg: 'File not found' });
        res.set('Content-Type', files[0].contentType || 'image/jpeg');
        avatarBucket.openDownloadStreamByName(req.params.filename).pipe(res);
    } catch (err) {
        res.status(404).json({ msg: 'File not found' });
    }
});

app.get('/api/files/resume/:filename', async (req, res) => {
    if (!resumeBucket) return res.status(503).json({ msg: 'Storage not ready' });
    try {
        const files = await resumeBucket.find({ filename: req.params.filename }).toArray();
        if (!files || files.length === 0) return res.status(404).json({ msg: 'File not found' });
        res.set('Content-Type', files[0].contentType || 'application/pdf');
        res.set('Content-Disposition', `inline; filename="${req.params.filename}"`);
        resumeBucket.openDownloadStreamByName(req.params.filename).pipe(res);
    } catch (err) {
        res.status(404).json({ msg: 'File not found' });
    }
});

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'CareerAxis API is running', timestamp: new Date().toISOString() });
});

// 404 Handler
app.use((req, res, next) => {
    const error = new Error(`Route not found - ${req.originalUrl}`);
    res.status(404);
    next(error);
});

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});