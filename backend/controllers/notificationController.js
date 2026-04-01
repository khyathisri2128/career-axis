const Notification = require('../models/Notification');
const { asyncHandler } = require('../middleware/errorMiddleware');

// GET /api/notifications
// Get all notifications for the logged-in user
exports.getNotifications = asyncHandler(async (req, res) => {
    const notifications = await Notification.find({ userId: req.user.id })
        .sort({ createdAt: -1 })
        .populate('jobId', 'title company')
        .populate('senderId', 'name avatar companyName');
        
    res.json(notifications);
});

// PUT /api/notifications/:id/read
// Mark a specific notification as read
exports.markAsRead = asyncHandler(async (req, res) => {
    const notification = await Notification.findOne({ _id: req.params.id, userId: req.user.id });
    
    if (!notification) {
        res.status(404);
        throw new Error('Notification not found');
    }

    notification.isRead = true;
    await notification.save();
    res.json({ message: 'Notification marked as read', notification });
});

// PUT /api/notifications/read-all
// Mark all notifications as read for the logged-in user
exports.markAllAsRead = asyncHandler(async (req, res) => {
    await Notification.updateMany(
        { userId: req.user.id, isRead: false },
        { $set: { isRead: true } }
    );
    res.json({ message: 'All notifications marked as read' });
});
