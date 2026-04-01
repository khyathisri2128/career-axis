import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const JobDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [hasApplied, setHasApplied] = useState(false);
    const [applying, setApplying] = useState(false);
    const [coverLetter, setCoverLetter] = useState('');
    const [showCoverInput, setShowCoverInput] = useState(false);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [jobRes] = await Promise.all([api.get(`/jobs/${id}`)]);
                setJob(jobRes.data);
                if (user?.role === 'jobseeker') {
                    try {
                        const appsRes = await api.get('/jobs/my/applications');
                        const apps = appsRes.data || [];
                        setHasApplied(apps.some(a => (a.jobId?._id || a.jobId) === id));
                    } catch { /* ignore */ }
                }
            } catch { toast.error('Failed to load job.'); }
            finally { setLoading(false); }
        };
        fetchAll();
    }, [id, user]);

    const handleApply = async () => {
        if (!user) { navigate('/login'); return; }
        setApplying(true);
        try {
            await api.post('/jobs/apply', { jobId: id, coverLetter });
            setHasApplied(true);
            setShowCoverInput(false);
            toast.success('Application submitted successfully!');
        } catch (err) {
            toast.error(err.response?.data?.msg || 'Failed to apply.');
        } finally { setApplying(false); }
    };

    const isOwner = job && user && (job.postedBy?._id === user.id || job.postedBy === user.id);
    const posted = job ? new Date(job.createdAt) : null;
    const daysAgo = posted ? Math.floor((Date.now() - posted) / (1000 * 60 * 60 * 24)) : 0;

    const typeStyle = {
        'Full-time': 'bg-[#E9F5EE] text-[#057642]',
        'Part-time': 'bg-[#FEF3DE] text-[#915907]',
        'Contract': 'bg-[#F0EBF8] text-[#6E3DC2]',
        'Internship': 'bg-[#EEF3F8] text-[#0A66C2]',
        'Freelance': 'bg-[#FDE8E8] text-[#B00020]',
    };

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--ca-bg)' }} className="min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col lg:flex-row gap-5">
                        <div className="flex-1 bg-white rounded-lg border border-[#E4E2DF] p-6 animate-pulse">
                            <div className="flex gap-4 mb-6">
                                <div className="skeleton w-16 h-16 rounded-lg shrink-0" />
                                <div className="flex-1 space-y-2"><div className="skeleton h-5 w-2/3 rounded" /><div className="skeleton h-4 w-1/3 rounded" /></div>
                            </div>
                            {[1,2,3,4].map(n => <div key={n} className="skeleton h-4 w-full rounded mb-3" />)}
                        </div>
                        <div className="lg:w-72 xl:w-80 bg-white rounded-lg border border-[#E4E2DF] p-6 h-48 animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    if (!job) return (
        <div style={{ backgroundColor: 'var(--ca-bg)' }} className="min-h-screen flex items-center justify-center">
            <div className="text-center py-16">
                <h2 className="text-2xl font-bold text-[#191919]">Job not found</h2>
                <button onClick={() => navigate('/jobs')} className="mt-4 text-[#0A66C2] font-semibold hover:underline">Browse all jobs</button>
            </div>
        </div>
    );

    return (
        <div style={{ backgroundColor: 'var(--ca-bg)' }} className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-xs text-[#666] mb-4">
                    <Link to="/jobs" className="hover:text-[#0A66C2] hover:underline">Jobs</Link>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    <span className="text-[#191919] font-medium truncate max-w-xs">{job.title}</span>
                </nav>

                <div className="flex flex-col lg:flex-row gap-5">
                    {/* ── LEFT: Job Details ── */}
                    <div className="flex-1 min-w-0 space-y-4">
                        {/* Header Card */}
                        <div className="bg-white border border-[#E4E2DF] rounded-lg p-5 sm:p-6">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-[#EEF3F8] border border-[#dce6f0] flex items-center justify-center text-[#0A66C2] font-extrabold text-2xl shrink-0">
                                    {(job.company || job.postedBy?.companyName || job.title)?.[0]?.toUpperCase() || 'J'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h1 className="text-xl sm:text-2xl font-bold text-[#191919] leading-tight">{job.title}</h1>
                                    <p className="text-[#0A66C2] font-semibold text-sm mt-0.5">
                                        {job.company || job.postedBy?.companyName || 'Company'}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-sm text-[#666]">
                                        <span className="flex items-center gap-1">
                                            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {job.location}
                                        </span>
                                        <span>{job.type}</span>
                                        {job.workMode && <span>{job.workMode}</span>}
                                        <span className="text-[#999] text-xs">
                                            {daysAgo === 0 ? 'Posted today' : `Posted ${daysAgo}d ago`} · {job.applicantCount || 0} applicants
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Badges row */}
                            <div className="flex flex-wrap gap-2 mt-4">
                                <span className={`text-xs font-semibold px-2.5 py-1 rounded ${typeStyle[job.type] || 'bg-gray-100 text-gray-600'}`}>{job.type}</span>
                                {job.workMode && <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F3F2EF] text-[#555]">{job.workMode}</span>}
                                {job.experienceLevel && <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F3F2EF] text-[#555]">{job.experienceLevel} level</span>}
                                {job.status === 'active'
                                    ? <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#E9F5EE] text-[#057642]">Actively hiring</span>
                                    : <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#FDE8E8] text-[#B00020]">Position closed</span>
                                }
                            </div>

                            {/* Recruiter actions */}
                            {isOwner && (
                                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[#E4E2DF]">
                                    <Link to={`/jobs/${id}/edit`} className="ca-btn ca-btn-outline text-xs px-4 py-1.5">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                        Edit Job
                                    </Link>
                                    <Link to={`/jobs/${id}/applications`} className="ca-btn ca-btn-primary text-xs px-4 py-1.5">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        View Applications
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* About the job */}
                        <div className="bg-white border border-[#E4E2DF] rounded-lg p-5 sm:p-6">
                            <h2 className="text-base font-bold text-[#191919] mb-4">About this role</h2>
                            {job.salary && job.salary !== 'Not disclosed' && (
                                <div className="flex items-center gap-2 mb-4 p-3 bg-[#F3F2EF] rounded-lg">
                                    <svg className="w-4 h-4 text-[#0A66C2] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="text-sm font-semibold text-[#191919]">{job.salary}</span>
                                    <span className="text-xs text-[#666]">per year (estimated)</span>
                                </div>
                            )}
                            <div className="prose prose-sm max-w-none text-[#333] text-sm leading-relaxed whitespace-pre-wrap">
                                {job.description}
                            </div>
                        </div>

                        {/* Skills */}
                        {job.skills?.length > 0 && (
                            <div className="bg-white border border-[#E4E2DF] rounded-lg p-5 sm:p-6">
                                <h2 className="text-base font-bold text-[#191919] mb-4">Required Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {job.skills.map(s => (
                                        <span key={s} className="px-3 py-1.5 border border-[#0A66C2]/30 text-[#0A66C2] text-sm font-medium rounded-full bg-[#EEF3F8]">
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Tags */}
                        {job.tags?.length > 0 && (
                            <div className="bg-white border border-[#E4E2DF] rounded-lg p-5 sm:p-6">
                                <h2 className="text-base font-bold text-[#191919] mb-4">Tags</h2>
                                <div className="flex flex-wrap gap-2">
                                    {job.tags.map(t => (
                                        <span key={t} className="px-3 py-1 border border-[#E4E2DF] text-[#555] text-sm rounded-full bg-[#F3F2EF]">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ── RIGHT: Apply Panel ── */}
                    <aside className="lg:w-72 xl:w-80 shrink-0">
                        <div className="bg-white border border-[#E4E2DF] rounded-lg p-5 sticky top-20 space-y-4">
                            {/* Apply section */}
                            {user?.role === 'jobseeker' && (
                                <div>
                                    {hasApplied ? (
                                        <div className="text-center py-3">
                                            <div className="w-10 h-10 bg-[#E9F5EE] rounded-full flex items-center justify-center mx-auto mb-2">
                                                <svg className="w-5 h-5 text-[#057642]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <p className="text-sm font-semibold text-[#057642]">Applied</p>
                                            <p className="text-xs text-[#666] mt-0.5">Your application has been submitted</p>
                                        </div>
                                    ) : job.status === 'closed' ? (
                                        <div className="text-center py-2">
                                            <p className="text-sm font-semibold text-[#B00020]">Applications closed</p>
                                        </div>
                                    ) : !showCoverInput ? (
                                        <button onClick={() => setShowCoverInput(true)}
                                            className="w-full py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-bold rounded-full transition-colors">
                                            Easy Apply
                                        </button>
                                    ) : (
                                        <div className="space-y-3">
                                            <label className="block text-xs font-semibold text-[#191919]">Cover Letter (optional)</label>
                                            <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
                                                rows={4} placeholder="Tell the recruiter why you're a great fit..."
                                                className="ca-input text-sm resize-none rounded-md" />
                                            <div className="flex gap-2">
                                                <button onClick={() => setShowCoverInput(false)}
                                                    className="flex-1 py-2 border border-[#E4E2DF] text-[#666] text-sm font-semibold rounded-full hover:bg-[#F3F2EF] transition-colors">
                                                    Cancel
                                                </button>
                                                <button onClick={handleApply} disabled={applying}
                                                    className="flex-1 py-2 bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-bold rounded-full transition-colors disabled:opacity-60">
                                                    {applying ? 'Submitting...' : 'Submit'}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Deadline */}
                            {job.deadline && (
                                <div className="flex items-center gap-2 p-3 bg-[#FEF3DE] rounded-lg border border-[#EDBC6E]/30">
                                    <svg className="w-4 h-4 text-[#915907] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <div>
                                        <p className="text-xs font-semibold text-[#915907]">Apply before</p>
                                        <p className="text-xs text-[#333]">{new Date(job.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                    </div>
                                </div>
                            )}

                            <div className="border-t border-[#E4E2DF] pt-4">
                                <h3 className="text-xs font-bold text-[#191919] uppercase tracking-wider mb-3">About the company</h3>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#EEF3F8] border border-[#dce6f0] flex items-center justify-center text-[#0A66C2] font-extrabold shrink-0">
                                        {(job.company || job.postedBy?.companyName || 'C')[0].toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[#191919]">{job.company || job.postedBy?.companyName || 'Company'}</p>
                                        {job.postedBy?.companyWebsite && (
                                            <a href={job.postedBy.companyWebsite} target="_blank" rel="noreferrer"
                                                className="text-xs text-[#0A66C2] hover:underline truncate block max-w-[160px]">
                                                {job.postedBy.companyWebsite.replace(/^https?:\/\//, '')}
                                            </a>
                                        )}
                                    </div>
                                </div>
                                {job.postedBy?.bio && (
                                    <p className="text-xs text-[#666] leading-relaxed line-clamp-3">{job.postedBy.bio}</p>
                                )}
                            </div>

                            {/* Job meta */}
                            <div className="border-t border-[#E4E2DF] pt-4 space-y-2.5">
                                <h3 className="text-xs font-bold text-[#191919] uppercase tracking-wider">Job Details</h3>
                                {[
                                    { label: 'Job type', value: job.type },
                                    { label: 'Work mode', value: job.workMode },
                                    { label: 'Experience', value: job.experienceLevel },
                                    { label: 'Applicants', value: `${job.applicantCount || 0} applied` },
                                ].filter(d => d.value).map(d => (
                                    <div key={d.label} className="flex justify-between items-center">
                                        <span className="text-xs text-[#666]">{d.label}</span>
                                        <span className="text-xs font-semibold text-[#333]">{d.value}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Not logged in */}
                            {!user && (
                                <div className="border-t border-[#E4E2DF] pt-4 space-y-2">
                                    <Link to={`/login`} className="block w-full text-center py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-bold rounded-full transition-colors">
                                        Sign in to Apply
                                    </Link>
                                    <Link to="/register" className="block w-full text-center py-2.5 border border-[#0A66C2] text-[#0A66C2] text-sm font-semibold rounded-full hover:bg-[#EEF3F8] transition-colors">
                                        Create Account
                                    </Link>
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            </div>

            {/* Mobile sticky apply bar */}
            {user?.role === 'jobseeker' && !hasApplied && job.status === 'active' && !showCoverInput && (
                <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E4E2DF] px-4 py-3 z-40">
                    <button onClick={() => setShowCoverInput(true)}
                        className="w-full py-3 bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-bold rounded-full transition-colors">
                        Easy Apply
                    </button>
                </div>
            )}
        </div>
    );
};

export default JobDetail;