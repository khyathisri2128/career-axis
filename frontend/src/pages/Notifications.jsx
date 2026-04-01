import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchNotifications = async () => {
        try {
            const res = await api.get('/notifications');
            setNotifications(res.data);
        } catch {
            toast.error('Failed to load notifications');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const markAllAsRead = async () => {
        try {
            await api.put('/notifications/read-all');
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
            toast.success('All marked as read');
        } catch {
            toast.error('Failed to mark read');
        }
    };

    const handleNotificationClick = async (notif) => {
        if (!notif.isRead) {
            try {
                await api.put(`/notifications/${notif._id}/read`);
                setNotifications(prev => prev.map(n => n._id === notif._id ? { ...n, isRead: true } : n));
            } catch (err) {
                console.error(err);
            }
        }

        // Navigate based on type
        if (notif.type === 'job_match' && notif.jobId) {
            navigate(`/jobs/${notif.jobId._id}`);
        } else if (notif.type === 'new_application' && notif.jobId) {
            navigate(`/jobs/${notif.jobId._id}/applications`);
        } else if (notif.type === 'application_status') {
            navigate('/my-applications');
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'job_match':
                return <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>;
            case 'new_application':
                return <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>;
            case 'application_status':
                return <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg></div>;
            default:
                return <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 shrink-0"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F3F2EF] py-8">
                <div className="max-w-3xl mx-auto px-4 sm:px-6">
                    <div className="bg-white rounded-lg border border-[#E4E2DF] overflow-hidden">
                        {[1,2,3,4].map(n => (
                            <div key={n} className="p-4 flex gap-4 border-b border-[#E4E2DF] animate-pulse">
                                <div className="w-10 h-10 bg-gray-200 rounded-full shrink-0"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div className="min-h-screen bg-[#F3F2EF] py-8">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                
                <div className="bg-white rounded-t-lg border border-b-0 border-[#E4E2DF] p-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-[#191919]">Notifications</h1>
                        <p className="text-xs text-[#666] mt-0.5">You have {unreadCount} unread notifications</p>
                    </div>
                    {unreadCount > 0 && (
                        <button onClick={markAllAsRead} className="text-sm font-semibold text-[#0A66C2] hover:bg-blue-50 px-3 py-1.5 rounded-full transition-colors">
                            Mark all as read
                        </button>
                    )}
                </div>

                <div className="bg-white rounded-b-lg border border-[#E4E2DF] overflow-hidden min-h-[400px]">
                    {notifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-[300px] text-center px-4">
                            <div className="w-16 h-16 bg-[#F3F2EF] rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-[#191919] mb-1">No notifications yet</h3>
                            <p className="text-sm text-[#666]">When you receive updates on your applications or jobs, they'll appear here.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-[#E4E2DF]">
                            {notifications.map(notif => (
                                <div 
                                    key={notif._id} 
                                    onClick={() => handleNotificationClick(notif)}
                                    className={`p-4 hover:bg-[#F3F2EF] cursor-pointer transition-colors flex gap-4 ${!notif.isRead ? 'bg-[#EEF3F8]/30' : ''}`}
                                >
                                    {getIcon(notif.type)}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <p className={`text-sm tracking-tight text-[#191919] ${!notif.isRead ? 'font-bold' : 'font-medium'}`}>
                                                {notif.message}
                                            </p>
                                            {!notif.isRead && <div className="w-2.5 h-2.5 bg-[#0A66C2] rounded-full shrink-0 mt-1"></div>}
                                        </div>
                                        <p className="text-xs text-[#666] mt-1.5 flex items-center gap-1">
                                            {notif.title} • {new Date(notif.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Notifications;
