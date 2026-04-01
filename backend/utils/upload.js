// backend/utils/upload.js
// Uses memory storage — files are manually streamed to GridFS in the controller.
// This avoids the "database connection must be open" error from multer-gridfs-storage.
const multer = require('multer');

const memoryStorage = multer.memoryStorage();

const avatarFilter = (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPEG, PNG, or WebP images are allowed.'), false);
};

const resumeFilter = (req, file, cb) => {
    if (file.mimetype === 'application/pdf') cb(null, true);
    else cb(new Error('Only PDF files are allowed.'), false);
};

const uploadAvatar = multer({
    storage: memoryStorage,
    fileFilter: avatarFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

const uploadResume = multer({
    storage: memoryStorage,
    fileFilter: resumeFilter,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
});

module.exports = { uploadAvatar, uploadResume };