import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const RecruiterDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [activeTab, setActiveTab] = useState('jobs');

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const res = await api.get('/jobs/my/jobs');
            setJobs(Array.isArray(res.data) ? res.data : (res.data.jobs || []));
        } catch { toast.error('Failed to load your jobs.'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchJobs(); }, []);

    const handleDelete = async (jobId) => {
        if (!window.confirm('Delete this job and all its applications?')) return;
        setDeletingId(jobId);
        try {
            await api.delete(`/jobs/${jobId}`);
            setJobs(prev => prev.filter(j => j._id !== jobId));
            toast.success('Job deleted.');
        } catch { toast.error('Failed to delete.'); }
        finally { setDeletingId(null); }
    };

    const handleToggle = async (job) => {
        try {
            const newStatus = job.status === 'active' ? 'closed' : 'active';
            await api.put(`/jobs/${job._id}`, { status: newStatus });
            setJobs(prev => prev.map(j => j._id === job._id ? { ...j, status: newStatus } : j));
            toast.success(`Job ${newStatus === 'active' ? 'activated' : 'closed'}.`);
        } catch { toast.error('Failed to update status.'); }
    };

    const totalApplicants = jobs.reduce((acc, j) => acc + (j.applicantCount || 0), 0);
    const activeJobs = jobs.filter(j => j.status === 'active').length;
    const closedJobs = jobs.filter(j => j.status === 'closed').length;

    return (
        <div style={{ backgroundColor: 'var(--ca-bg)' }} className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-xl font-bold text-[#191919]">Recruiter Dashboard</h1>
                        <p className="text-sm text-[#666] mt-0.5">Welcome back, {user?.name?.split(' ')[0]}</p>
                    </div>
                    <Link to="/jobs/create"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-bold rounded-full transition-colors self-start sm:self-auto">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Post a Job
                    </Link>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {[
                        { label: 'Total Jobs', value: jobs.length, icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', color: 'bg-[#EEF3F8] text-[#0A66C2]' },
                        { label: 'Active Jobs', value: activeJobs, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'bg-[#E9F5EE] text-[#057642]' },
                        { label: 'Total Applicants', value: totalApplicants, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', color: 'bg-[#F0EBF8] text-[#6E3DC2]' },
                        { label: 'Closed Jobs', value: closedJobs, icon: 'M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636', color: 'bg-[#FDE8E8] text-[#B00020]' },
                    ].map(stat => (
                        <div key={stat.label} className="bg-white border border-[#E4E2DF] rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-semibold text-[#666] uppercase tracking-wide">{stat.label}</span>
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.color}`}>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                                    </svg>
                                </div>
                            </div>
                            <p className="text-2xl font-extrabold text-[#191919]">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="bg-white border border-[#E4E2DF] rounded-lg overflow-hidden">
                    <div className="flex border-b border-[#E4E2DF] overflow-x-auto">
                        {[{ id: 'jobs', label: 'My Jobs' }].map(tab => (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-3.5 text-sm font-semibold shrink-0 border-b-2 transition-colors ${
                                    activeTab === tab.id
                                        ? 'border-[#0A66C2] text-[#0A66C2] bg-[#F9F9F9]'
                                        : 'border-transparent text-[#666] hover:text-[#191919] hover:bg-[#F3F2EF]'
                                }`}>
                                {tab.label}
                                {tab.id === 'jobs' && jobs.length > 0 && (
                                    <span className="ml-2 text-xs bg-[#EEF3F8] text-[#0A66C2] px-1.5 py-0.5 rounded-full font-bold">{jobs.length}</span>
                                )}
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <div className="divide-y divide-[#E4E2DF]">
                            {[1, 2, 3].map(n => (
                                <div key={n} className="p-4 sm:p-5 flex gap-3 animate-pulse">
                                    <div className="skeleton w-12 h-12 rounded-lg shrink-0" />
                                    <div className="flex-1 space-y-2"><div className="skeleton h-4 w-1/2 rounded" /><div className="skeleton h-3 w-1/3 rounded" /></div>
                                </div>
                            ))}
                        </div>
                    ) : jobs.length === 0 ? (
                        <div className="text-center py-16 px-4">
                            <div className="w-14 h-14 bg-[#F3F2EF] rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-7 h-7 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <p className="text-sm font-semibold text-[#191919] mb-1">No jobs posted yet</p>
                            <p className="text-xs text-[#666] mb-4">Post your first job to start receiving applications</p>
                            <Link to="/jobs/create" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0A66C2] text-white text-sm font-bold rounded-full hover:bg-[#004182] transition-colors">
                                Post a Job
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-[#E4E2DF]">
                            {jobs.map(job => (
                                <div key={job._id} className="p-4 sm:p-5 hover:bg-[#F9F9F9] transition-colors">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                                        {/* Logo + Info */}
                                        <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                                            <div className="w-10 h-10 rounded-lg bg-[#EEF3F8] border border-[#dce6f0] flex items-center justify-center text-[#0A66C2] font-bold text-sm shrink-0">
                                                {job.title?.[0]?.toUpperCase()}
                                            </div>
                                            <div className="min-w-0">
                                                <button onClick={() => navigate(`/jobs/${job._id}`)} className="text-sm font-semibold text-[#191919] hover:text-[#0A66C2] transition-colors line-clamp-1 text-left">
                                                    {job.title}
                                                </button>
                                                <div className="flex flex-wrap items-center gap-2 mt-0.5">
                                                    <span className="text-xs text-[#666]">{job.location}</span>
                                                    <span className="text-xs text-[#999]">·</span>
                                                    <span className="text-xs text-[#666]">{job.type}</span>
                                                    <span className="text-xs text-[#999]">·</span>
                                                    <span className="text-xs text-[#666]">{job.applicantCount || 0} applicants</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status + Actions */}
                                        <div className="flex items-center gap-2 flex-wrap sm:shrink-0">
                                            {/* Status toggle */}
                                            <button onClick={() => handleToggle(job)}
                                                className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors ${
                                                    job.status === 'active'
                                                        ? 'bg-[#E9F5EE] text-[#057642] hover:bg-[#c8e8d6]'
                                                        : 'bg-[#F3F2EF] text-[#666] hover:bg-[#e8e6e3]'
                                                }`}>
                                                {job.status === 'active' ? 'Active' : 'Closed'}
                                            </button>

                                            <Link to={`/jobs/${job._id}/applications`}
                                                className="text-xs font-semibold px-3 py-1 rounded-full border border-[#0A66C2]/30 text-[#0A66C2] bg-[#EEF3F8] hover:bg-[#dce9f7] transition-colors">
                                                Applications
                                            </Link>

                                            <Link to={`/jobs/${job._id}/edit`}
                                                className="p-1.5 text-[#666] hover:text-[#0A66C2] hover:bg-[#EEF3F8] rounded-md transition-colors">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                </svg>
                                            </Link>

                                            <button onClick={() => handleDelete(job._id)} disabled={deletingId === job._id}
                                                className="p-1.5 text-[#666] hover:text-[#B00020] hover:bg-[#FDE8E8] rounded-md transition-colors disabled:opacity-40">
                                                {deletingId === job._id
                                                    ? <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                                    : <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                }
                                            </button>
                                        </div>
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

export default RecruiterDashboard;