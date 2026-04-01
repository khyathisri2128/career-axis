import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const JobApplications = () => {
    const { id: jobId } = useParams();
    const navigate = useNavigate();
    const [applications, setApplications] = useState([]);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expandedApp, setExpandedApp] = useState(null);
    const [emailModal, setEmailModal] = useState({ open: false, appId: null, applicantName: '' });
    const [emailData, setEmailData] = useState({ subject: '', message: '' });
    const [sendingEmail, setSendingEmail] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [jobRes, appsRes] = await Promise.all([
                    api.get(`/jobs/${jobId}`),
                    api.get(`/jobs/applications/${jobId}`)
                ]);
                setJob(jobRes.data);
                setApplications(appsRes.data || []);
            } catch (err) {
                toast.error('Failed to load applications.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [jobId]);

    const handleUpdateStatus = async (appId, status) => {
        try {
            await api.patch(`/jobs/applications/${appId}/status`, { status });
            setApplications(prev => prev.map(app => app._id === appId ? { ...app, status } : app));
            toast.success(`Status updated to ${status}`);
        } catch {
            toast.error('Failed to update status');
        }
    };

    const handleSendEmail = async (e) => {
        e.preventDefault();
        if (!emailData.subject || !emailData.message) return toast.error('Please fill all fields');
        setSendingEmail(true);
        try {
            await api.post(`/jobs/applications/${emailModal.appId}/email`, emailData);
            toast.success('Email sent successfully!');
            setEmailModal({ open: false, appId: null, applicantName: '' });
            setEmailData({ subject: '', message: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to send email');
        } finally {
            setSendingEmail(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-64 mb-8" />
                    <div className="space-y-4">
                        {[1, 2, 3].map(n => (
                            <div key={n} className="bg-white rounded-2xl border border-gray-100 p-6">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full shrink-0" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-gray-200 rounded w-1/3" />
                                        <div className="h-3 bg-gray-200 rounded w-1/4" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const statusCounts = {
        pending: applications.filter(a => a.status === 'pending').length,
        shortlisted: applications.filter(a => a.status === 'shortlisted').length,
        hired: applications.filter(a => a.status === 'hired').length,
        rejected: applications.filter(a => a.status === 'rejected').length,
    };

    return (
        <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
            <button onClick={() => navigate('/recruiter')} className="group mb-6 inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
                <svg className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
            </button>

            {/* Job Header */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-gray-900">{job?.title}</h1>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-gray-500">
                        <span>{job?.company || 'Your Company'}</span>
                        <span className="text-gray-300">·</span>
                        <span>{job?.location}</span>
                        <span className="text-gray-300">·</span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${job?.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                            {job?.status === 'active' ? 'Active' : 'Closed'}
                        </span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Link to={`/jobs/${jobId}/edit`} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        Edit Job
                    </Link>
                    <Link to={`/jobs/${jobId}`} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 border border-gray-200 rounded-xl hover:bg-gray-200 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        View Listing
                    </Link>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                    { label: 'Total', count: applications.length, cls: 'bg-gray-50 text-gray-700 border-gray-200' },
                    { label: 'Pending', count: statusCounts.pending, cls: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
                    { label: 'Shortlisted', count: statusCounts.shortlisted, cls: 'bg-blue-50 text-blue-700 border-blue-200' },
                    { label: 'Hired', count: statusCounts.hired, cls: 'bg-green-50 text-green-700 border-green-200' },
                ].map(s => (
                    <div key={s.label} className={`rounded-2xl border p-4 text-center ${s.cls}`}>
                        <p className="text-2xl font-extrabold">{s.count}</p>
                        <p className="text-xs font-semibold mt-0.5">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Applications */}
            {applications.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">No applications yet</h3>
                    <p className="text-sm text-gray-500 mt-1">Applications will appear here as candidates apply.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {applications.map(app => {
                        const isExpanded = expandedApp === app._id;
                        return (
                            <div key={app._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all">
                                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                                    {/* Avatar + Name */}
                                    <Link to={`/seekers/${app.userId?._id}`} className="flex items-center gap-3 flex-1 min-w-0 group hover:opacity-80 transition-opacity">
                                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-blue-700 font-bold text-base border border-blue-100 shrink-0">
                                            {app.userId?.name?.charAt(0).toUpperCase() || '?'}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="font-bold text-[#0A66C2] text-sm group-hover:underline">{app.userId?.name || 'Unknown'}</div>
                                            <div className="text-xs text-gray-500 truncate">{app.userId?.email}</div>
                                            {app.userId?.headline && (
                                                <div className="text-xs text-gray-400 mt-0.5 truncate">{app.userId.headline}</div>
                                            )}
                                        </div>
                                    </Link>

                                    {/* Skills */}
                                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                                        {app.userId?.skills?.slice(0, 3).map((s, i) => (
                                            <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md font-medium">{s}</span>
                                        ))}
                                        {(app.userId?.skills?.length || 0) > 3 && (
                                            <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-md">+{app.userId.skills.length - 3}</span>
                                        )}
                                        {(!app.userId?.skills?.length) && <span className="text-xs text-gray-400 italic">No skills listed</span>}
                                    </div>

                                    {/* Experience */}
                                    <div className="text-xs text-gray-500 shrink-0">
                                        {app.userId?.experience ? `${app.userId.experience} yrs exp` : 'Exp. not listed'}
                                    </div>

                                    {/* Applied date */}
                                    <div className="text-xs text-gray-400 shrink-0">
                                        {new Date(app.appliedAt || app.createdAt).toLocaleDateString()}
                                    </div>

                                    {/* Status Dropdown */}
                                    <select
                                        value={app.status || 'pending'}
                                        onChange={e => handleUpdateStatus(app._id, e.target.value)}
                                        className={`text-xs font-semibold px-3 py-2 rounded-xl border cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 shrink-0 transition-colors ${
                                            app.status === 'pending' ? 'bg-yellow-50 text-yellow-800 border-yellow-200' :
                                            app.status === 'shortlisted' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                                            app.status === 'rejected' ? 'bg-red-50 text-red-800 border-red-200' :
                                            'bg-green-50 text-green-800 border-green-200'
                                        }`}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="shortlisted">Shortlisted</option>
                                        <option value="rejected">Rejected</option>
                                        <option value="hired">Hired</option>
                                    </select>

                                    {/* Actions */}
                                    <div className="flex gap-2 shrink-0">
                                        <button onClick={() => setEmailModal({ open: true, appId: app._id, applicantName: app.userId?.name || 'Applicant' })}
                                            className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Send Email">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </button>
                                        <button onClick={() => setExpandedApp(isExpanded ? null : app._id)}
                                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View cover letter">
                                            <svg className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        <Link to={`/seekers/${app.userId?._id}`}
                                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View profile">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>

                                {/* Expanded Cover Letter */}
                                {isExpanded && (
                                    <div className="border-t border-gray-100 px-5 py-4 bg-gray-50">
                                        <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Cover Letter</p>
                                        <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                                            {app.coverLetter || 'No cover letter provided.'}
                                        </p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Email Modal */}
            {emailModal.open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-900">Email {emailModal.applicantName}</h3>
                            <button onClick={() => setEmailModal({ open: false, appId: null, applicantName: '' })} className="text-gray-400 hover:text-gray-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <form onSubmit={handleSendEmail} className="p-6">
                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject</label>
                                <input type="text"
                                    value={emailData.subject}
                                    onChange={e => setEmailData({ ...emailData, subject: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                    placeholder="e.g. Interview Invitation for Software Engineer"
                                    required
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                                <textarea
                                    value={emailData.message}
                                    onChange={e => setEmailData({ ...emailData, message: e.target.value })}
                                    rows={5}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                                    placeholder="Write your email here..."
                                    required
                                />
                            </div>
                            <div className="flex gap-3 justify-end">
                                <button type="button" onClick={() => setEmailModal({ open: false, appId: null, applicantName: '' })}
                                    className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" disabled={sendingEmail}
                                    className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2">
                                    {sendingEmail ? (
                                        <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg> Sending...</>
                                    ) : (
                                        <>Send Email</>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobApplications;