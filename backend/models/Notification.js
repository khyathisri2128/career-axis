const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { 
        type: String, 
        enum: ['job_match', 'new_application', 'application_status', 'general'], 
        required: true 
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    
    // Optional IDs for generating links on the frontend
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application' },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // e.g., recruiter who changed status
    
    isRead: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
