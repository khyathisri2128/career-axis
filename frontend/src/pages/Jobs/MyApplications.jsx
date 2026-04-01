import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const statusStyle = {
    pending:     { bg: 'bg-[#FEF3DE]', text: 'text-[#915907]', label: 'Pending' },
    reviewing:   { bg: 'bg-[#EEF3F8]', text: 'text-[#0A66C2]', label: 'Reviewing' },
    shortlisted: { bg: 'bg-[#E9F5EE]', text: 'text-[#057642]', label: 'Shortlisted' },
    rejected:    { bg: 'bg-[#FDE8E8]', text: 'text-[#B00020]', label: 'Rejected' },
    hired:       { bg: 'bg-[#E9F5EE]', text: 'text-[#057642]', label: 'Hired' },
};

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const res = await api.get('/jobs/my/applications');
                setApplications(Array.isArray(res.data) ? res.data : (res.data.applications || []));
            } catch { toast.error('Failed to load applications.'); }
            finally { setLoading(false); }
        };
        fetchApps();
    }, []);

    const counts = {
        total: applications.length,
        pending: applications.filter(a => a.status === 'pending').length,
        reviewing: applications.filter(a => a.status === 'reviewing').length,
        shortlisted: applications.filter(a => a.status === 'shortlisted').length,
    };

    return (
        <div style={{ backgroundColor: 'var(--ca-bg)' }} className="min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <h1 className="text-xl font-bold text-[#191919] mb-2">My Applications</h1>
                <p className="text-sm text-[#666] mb-6">Track the status of all your job applications</p>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {[
                        { label: 'Applied', value: counts.total, color: 'border-l-[#0A66C2]' },
                        { label: 'Pending', value: counts.pending, color: 'border-l-[#915907]' },
                        { label: 'Reviewing', value: counts.reviewing, color: 'border-l-[#0A66C2]' },
                        { label: 'Shortlisted', value: counts.shortlisted, color: 'border-l-[#057642]' },
                    ].map(s => (
                        <div key={s.label} className={`bg-white border border-[#E4E2DF] border-l-4 ${s.color} rounded-lg p-3`}>
                            <p className="text-2xl font-extrabold text-[#191919]">{s.value}</p>
                            <p className="text-xs text-[#666] font-medium mt-0.5">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Applications list */}
                <div className="bg-white border border-[#E4E2DF] rounded-lg overflow-hidden">
                    {loading ? (
                        <div className="divide-y divide-[#E4E2DF]">
                            {[1, 2, 3].map(n => (
                                <div key={n} className="p-5 flex gap-4 animate-pulse">
                                    <div className="skeleton w-12 h-12 rounded-lg shrink-0" />
                                    <div className="flex-1 space-y-2"><div className="skeleton h-4 w-1/2 rounded" /><div className="skeleton h-3 w-1/3 rounded" /></div>
                                </div>
                            ))}
                        </div>
                    ) : applications.length === 0 ? (
                        <div className="text-center py-16 px-4">
                            <div className="w-14 h-14 bg-[#F3F2EF] rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-7 h-7 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <p className="font-semibold text-[#191919] mb-1">No applications yet</p>
                            <p className="text-sm text-[#666] mb-4">Start applying to jobs that match your skills</p>
                            <Link to="/jobs" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0A66C2] text-white text-sm font-bold rounded-full hover:bg-[#004182] transition-colors">
                                Browse Jobs
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-[#E4E2DF]">
                            {applications.map(app => {
                                const job = app.jobId || {};
                                const s = statusStyle[app.status] || statusStyle.pending;
                                const applied = app.appliedAt ? new Date(app.appliedAt) : new Date(app.createdAt || Date.now());
                                return (
                                    <div key={app._id} className="p-4 sm:p-5 hover:bg-[#F9F9F9] transition-colors">
                                        <div className="flex gap-3 sm:gap-4">
                                            {/* Logo */}
                                            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-[#EEF3F8] border border-[#dce6f0] flex items-center justify-center text-[#0A66C2] font-bold text-base shrink-0">
                                                {(job.title || job.company || 'J')[0]?.toUpperCase()}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-start justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <Link to={`/jobs/${job._id}`} className="text-sm font-semibold text-[#191919] hover:text-[#0A66C2] hover:underline line-clamp-1">
                                                            {job.title || 'Job'}
                                                        </Link>
                                                        <p className="text-xs text-[#666] mt-0.5">{job.company || job.postedBy?.companyName || 'Company'}</p>
                                                    </div>
                                                    <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${s.bg} ${s.text}`}>
                                                        {s.label}
                                                    </span>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#666]">
                                                    {job.location && <span>{job.location}</span>}
                                                    {job.type && <span>{job.type}</span>}
                                                    <span>Applied {applied.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                                </div>
                                                {app.coverLetter && (
                                                    <details className="mt-3">
                                                        <summary className="text-xs text-[#0A66C2] font-semibold cursor-pointer hover:underline">View cover letter</summary>
                                                        <p className="mt-2 text-xs text-[#444] leading-relaxed bg-[#F3F2EF] p-3 rounded-md whitespace-pre-wrap">
                                                            {app.coverLetter}
                                                        </p>
                                                    </details>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyApplications;