import React, { useContext, useEffect, useState, useCallback, useRef } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import Navbar from '../../components/Navbar';

/* ─── ANIMATED NUMBER ──────────────────────────── */
const AnimatedNumber = ({ value, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const target = parseInt(value.replace(/[^0-9]/g, ''));
    const suffix = value.replace(/[0-9]/g, '');

    useEffect(() => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [target, duration]);

    return <span>{count.toLocaleString()}{suffix}</span>;
};

/* ─── GUEST LANDING ─────────────────────────────── */
const GuestLanding = () => (
    <div style={{ backgroundColor: 'var(--ca-bg)' }}>
        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #0A66C2 0%, #004182 100%)' }} className="pt-14 pb-16 sm:pt-20 sm:pb-24 px-4 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 0%, transparent 50%), radial-gradient(circle at 20% 80%, white 0%, transparent 50%)' }} />

            <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-up">
                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-4 tracking-tight leading-tight">
                    Find Your Next <span className="text-blue-200">Dream Job</span>
                </h1>
                <p className="text-blue-100/90 text-sm sm:text-base mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed">
                    Connect with top companies, apply in one click, and track your career — all for free.
                </p>

                {/* Search Bar — Naukri style */}
                <div className="max-w-2xl mx-auto bg-white rounded-xl sm:rounded-full shadow-2xl flex flex-col sm:flex-row items-stretch mb-6 sm:mb-8 overflow-hidden border border-white/10 relative z-20">
                    <div className="flex-1 flex items-center gap-2 px-4 sm:px-5 py-3 border-b sm:border-b-0 sm:border-r border-gray-200">
                        <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        <input type="text" placeholder="Job title, skills or company" className="w-full text-sm outline-none text-gray-700 bg-transparent placeholder-gray-400" />
                    </div>
                    <div className="flex-1 flex items-center gap-2 px-4 sm:px-5 py-3 border-b sm:border-b-0 border-gray-200">
                        <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        <input type="text" placeholder="City or remote" className="w-full text-sm outline-none text-gray-700 bg-transparent placeholder-gray-400" />
                    </div>
                    <Link to="/register" className="px-6 py-3 sm:py-0 flex items-center justify-center bg-[#0A66C2] text-white font-semibold text-sm hover:bg-[#004182] transition-colors text-center sm:rounded-r-full whitespace-nowrap m-1 rounded-lg sm:m-0 sm:rounded-l-none">
                        Search Jobs
                    </Link>
                </div>

                <div className="flex flex-wrap justify-center gap-4 text-blue-100/60 text-xs">
                    <span className="flex items-center gap-1.5"><svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg> Verified Jobs</span>
                    <span className="flex items-center gap-1.5"><svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg> 1-Click Apply</span>
                    <span className="flex items-center gap-1.5"><svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg> Real-time Updates</span>
                </div>
            </div>
        </div>

        {/* Stats Section — clean white bar, fully separated */}
        <div className="bg-white border-b border-gray-100">
            <div className="max-w-5xl mx-auto px-4 py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
                {[{ num: '50K+', label: 'Active Jobs' }, { num: '10K+', label: 'Companies Hiring' }, { num: '98%', label: 'Success Rate' }].map(s => (
                    <div key={s.label} className="text-center py-2 sm:py-3 px-6 animate-fade-in flex flex-col items-center justify-center">
                        <p className="text-[22px] sm:text-[26px] font-extrabold text-[#0A66C2] leading-none mb-1">
                            <AnimatedNumber value={s.num} />
                        </p>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider leading-none mt-1">{s.label}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Why CareerAxis */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-14">
            <h2 className="text-lg sm:text-3xl font-bold text-[#191919] text-center mb-8 animate-fade-up">
                Why <span className="text-[#0A66C2]">CareerAxis?</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                    { icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Smart Matching', desc: 'Personalized job recommendations based on your skills and experience.', color: 'blue' },
                    { icon: 'M13 10V3L4 14h7v7l9-11h-7z', title: 'One-Click Apply', desc: 'Your profile is your resume. Apply to any job in seconds.', color: 'orange' },
                    { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'Track Everything', desc: 'Real-time status updates from recruiters at every stage.', color: 'purple' },
                ].map((f, i) => (
                    <div key={f.title}
                        className="bg-white rounded-lg border border-gray-100 p-5 hover:border-[#0A66C2] shadow-sm hover:shadow-md transition-all group animate-fade-up"
                        style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
                        <div className={`w-9 h-9 rounded-lg bg-${f.color}-50 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                            <svg className={`w-5 h-5 text-${f.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.icon} />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-sm text-[#191919] mb-1.5">{f.title}</h3>
                        <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-[#0A66C2] py-10 px-4 text-center">
            <h2 className="text-lg sm:text-3xl font-bold text-white mb-2">Ready to find your next role?</h2>
            <p className="text-blue-100/80 mb-5 text-sm max-w-sm mx-auto">Join thousands of professionals who found their dream jobs on CareerAxis.</p>
            <Link to="/register" className="inline-block px-6 py-2.5 bg-white text-[#0A66C2] font-bold rounded-full text-sm hover:bg-blue-50 shadow transition-all">
                Join for Free
            </Link>
        </div>
    </div>
);

/* ─── DROPDOWN FILTER ────────────────────────────── */
const DropdownFilter = ({ label, options, value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }} ref={containerRef}>
            <button
                type="button"
                onClick={() => setIsOpen(prev => !prev)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    border: value ? '1.5px solid #0A66C2' : '1.5px solid #D1D5DB',
                    background: value ? '#0A66C2' : '#fff',
                    color: value ? '#fff' : '#374151',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.15s',
                }}
            >
                {value || label}
                <svg
                    style={{ width: 14, height: 14, transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    left: 0,
                    minWidth: '180px',
                    background: '#fff',
                    border: '1px solid #E4E2DF',
                    borderRadius: '12px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    zIndex: 9999,
                    padding: '6px 0',
                    overflow: 'hidden',
                }}>
                    <button
                        type="button"
                        onClick={() => { onChange(''); setIsOpen(false); }}
                        style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 16px', fontSize: '13px', color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
                        onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                        All {label}
                    </button>
                    <div style={{ borderTop: '1px solid #F3F4F6', margin: '4px 0' }} />
                    {options.filter(Boolean).map(o => (
                        <button
                            type="button"
                            key={o}
                            onClick={() => { onChange(o); setIsOpen(false); }}
                            style={{
                                display: 'block', width: '100%', textAlign: 'left',
                                padding: '8px 16px', fontSize: '13px', background: value === o ? '#EEF3F8' : 'none',
                                color: value === o ? '#0A66C2' : '#374151',
                                fontWeight: value === o ? 700 : 400,
                                border: 'none', cursor: 'pointer',
                            }}
                            onMouseEnter={e => { if (value !== o) e.currentTarget.style.background = '#F9FAFB'; }}
                            onMouseLeave={e => { if (value !== o) e.currentTarget.style.background = 'none'; }}
                        >
                            {o}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

/* ─── JOB CARD ───────────────────────────────────── */
const typeStyle = {
    'Full-time': 'bg-[#E9F5EE] text-[#057642]',
    'Part-time': 'bg-[#FEF3DE] text-[#915907]',
    'Contract': 'bg-[#F0EBF8] text-[#6E3DC2]',
    'Internship': 'bg-[#EEF3F8] text-[#0A66C2]',
    'Freelance': 'bg-[#FDE8E8] text-[#B00020]',
};

const JobCard = ({ job, onClick }) => {
    const posted = new Date(job.createdAt);
    const daysAgo = Math.floor((Date.now() - posted) / (1000 * 60 * 60 * 24));
    const postedLabel = daysAgo === 0 ? 'Today' : daysAgo === 1 ? '1 day ago' : `${daysAgo} days ago`;
    const logo = (job.company || job.postedBy?.companyName || job.title)?.[0]?.toUpperCase() || 'J';

    return (
        <div onClick={onClick}
            className="bg-white border border-[#E4E2DF] rounded-lg p-4 sm:p-5 cursor-pointer hover:border-[#0A66C2] hover:shadow-md transition-all group">
            <div className="flex gap-3 sm:gap-4">
                {/* Company Logo */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-[#EEF3F8] border border-[#dce6f0] flex items-center justify-center text-[#0A66C2] font-extrabold text-lg shrink-0">
                    {logo}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                            <h3 className="font-semibold text-[#191919] group-hover:text-[#0A66C2] transition-colors line-clamp-1 text-sm sm:text-base">
                                {job.title}
                            </h3>
                            <p className="text-sm text-[#666] mt-0.5 truncate">
                                {job.company || job.postedBy?.companyName || 'Company'}
                            </p>
                        </div>
                        <span className={`shrink-0 text-xs font-semibold px-2 py-0.5 rounded ${typeStyle[job.type] || 'bg-gray-100 text-gray-600'}`}>
                            {job.type}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
                        <span className="flex items-center gap-1 text-xs text-[#666]">
                            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {job.location}
                        </span>
                        {job.workMode && (
                            <span className="text-xs text-[#666] bg-[#F3F2EF] px-2 py-0.5 rounded">{job.workMode}</span>
                        )}
                        {job.experienceLevel && (
                            <span className="text-xs text-[#666]">{job.experienceLevel}</span>
                        )}
                        {job.salary && job.salary !== 'Not disclosed' && (
                            <span className="text-xs text-[#666] font-medium">{job.salary}</span>
                        )}
                    </div>

                    {(job.skills?.length > 0) && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                            {job.skills.slice(0, 4).map(s => (
                                <span key={s} className="text-xs px-2 py-0.5 border border-[#E4E2DF] rounded-full text-[#555] bg-white">{s}</span>
                            ))}
                            {job.skills.length > 4 && (
                                <span className="text-xs px-2 py-0.5 border border-[#E4E2DF] rounded-full text-[#555]">+{job.skills.length - 4}</span>
                            )}
                        </div>
                    )}

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F3F2EF]">
                        <span className="text-xs text-[#999]">{postedLabel} · {job.applicantCount || 0} applicants</span>
                        <span className="text-xs font-semibold text-[#0A66C2] group-hover:underline">View Job</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ─── JOB BROWSER (authenticated) ───────────────── */
const JobBrowser = ({ user }) => {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [suggestedJobs, setSuggestedJobs] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('');
    const [workModeFilter, setWorkModeFilter] = useState('');
    const [expFilter, setExpFilter] = useState('');
    const [page, setPage] = useState(1);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const limit = 12;

    const fetchJobs = useCallback(async () => {
        setLoading(true);
        try {
            const params = { page, limit };
            if (search) params.search = search;
            if (typeFilter) params.type = typeFilter;
            if (workModeFilter) params.workMode = workModeFilter;
            if (expFilter) params.experienceLevel = expFilter;
            const res = await api.get('/jobs', { params });
            const data = res.data;
            setJobs(Array.isArray(data) ? data : (data.jobs || []));
            setTotal(typeof data.total === 'number' ? data.total : (Array.isArray(data) ? data.length : 0));
        } catch { setJobs([]); }
        finally { setLoading(false); }
    }, [search, typeFilter, workModeFilter, expFilter, page]);

    const fetchSuggestedJobs = useCallback(async () => {
        if (user?.role !== 'jobseeker' || !user?.skills?.length) return;
        try {
            const res = await api.get('/jobs', { params: { skills: user.skills.join(','), limit: 4 } });
            const data = res.data;
            setSuggestedJobs(Array.isArray(data) ? data : (data.jobs || []));
        } catch { }
    }, [user]);

    useEffect(() => { fetchJobs(); }, [fetchJobs]);
    useEffect(() => { fetchSuggestedJobs(); }, [fetchSuggestedJobs]);

    const handleSearch = (e) => { e.preventDefault(); setSearch(searchInput); setPage(1); };
    const clearFilters = () => { setSearchInput(''); setSearch(''); setTypeFilter(''); setWorkModeFilter(''); setExpFilter(''); setPage(1); };
    const totalPages = Math.ceil(total / limit);
    const hasFilters = search || typeFilter || workModeFilter || expFilter;

    // Active filter chips
    const activeChips = [
        search && { label: `"${search}"`, clear: () => { setSearch(''); setSearchInput(''); setPage(1); } },
        typeFilter && { label: typeFilter, clear: () => { setTypeFilter(''); setPage(1); } },
        workModeFilter && { label: workModeFilter, clear: () => { setWorkModeFilter(''); setPage(1); } },
        expFilter && { label: expFilter, clear: () => { setExpFilter(''); setPage(1); } },
    ].filter(Boolean);

    // ─── RECRUITER LANDING ─────────────────────
    if (user?.role === 'recruiter') {
        return (
            <div className="min-h-screen bg-[#F3F2EF] animate-fade-in">
            <div className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-8 relative overflow-hidden">
                    <div className="relative z-10 animate-fade-up">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                            Hire Your Next <span className="text-[#0A66C2]">Star Team Member</span>
                        </h1>
                        <p className="text-[#64748B] text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
                            Reach thousands of professionals, review quality candidates, and manage your talent pipeline with ease.
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center sm:justify-start gap-4">
                            <Link to="/jobs/create" className="px-6 py-2.5 bg-[#0A66C2] text-white font-bold rounded-full hover:bg-[#004182] transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20 text-sm">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
                                Post a Job
                            </Link>
                            <Link to="/profile" className="px-6 py-2.5 bg-white text-[#475569] font-bold rounded-full border border-[#E2E8F0] hover:bg-[#F1F5F9] transition-all text-sm">
                                View Profile
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                        <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow animate-fade-up" style={{ animationDelay: '0.1s' }}>
                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest mb-1">Active Roles</p>
                                <p className="text-2xl font-black text-[#0F172A] leading-none">{total}</p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow animate-fade-up" style={{ animationDelay: '0.2s' }}>
                            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0 border border-green-100">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest mb-1">Total Applicants</p>
                                <p className="text-2xl font-black text-[#0F172A] leading-none">{jobs.reduce((acc, curr) => acc + (curr.applicantCount || 0), 0)}</p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow animate-fade-up" style={{ animationDelay: '0.3s' }}>
                            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest mb-1">Impact Views</p>
                                <p className="text-2xl font-black text-[#0F172A] leading-none">1,240 <span className="text-xs font-bold text-green-500 ml-1">+12%</span></p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-bold text-[#191919]">Your Active Postings</h2>
                        <Link to="/recruiter" className="text-xs font-semibold text-[#0A66C2] hover:underline">View All →</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {jobs.map((job, idx) => (
                            <div key={job._id} className="bg-white p-5 rounded-xl border border-[#E2E8F0] hover:border-[#0A66C2] shadow-sm hover:shadow-md transition-all animate-fade-up group" style={{ animationDelay: `${0.4 + idx * 0.1}s` }}>
                                <div className="flex items-start justify-between gap-4 mb-4">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-11 h-11 rounded-xl bg-[#EEF3F8] flex items-center justify-center text-[#0A66C2] font-black text-lg border border-[#dce6f0] shrink-0 group-hover:scale-105 transition-transform">{job.title[0]}</div>
                                        <div className="min-w-0">
                                            <h3 className="font-bold text-[#0F172A] truncate group-hover:text-[#0A66C2] transition-colors">{job.title}</h3>
                                            <p className="text-xs text-[#64748B] flex items-center gap-1 mt-0.5">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                                {job.location} · <span className="font-semibold text-[#0A66C2]">{job.type}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] font-bold py-0.5 px-2.5 rounded-full uppercase tracking-widest ${job.status === 'active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                                        {job.status}
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div className="bg-[#F8FAFC] rounded-lg p-3 border border-[#F1F5F9] text-center">
                                        <p className="text-base font-black text-[#0F172A] leading-none mb-1">{job.applicantCount || 0}</p>
                                        <p className="text-[9px] font-bold text-[#64748B] uppercase tracking-tighter">Applicants</p>
                                    </div>
                                    <div className="bg-[#F8FAFC] rounded-lg p-3 border border-[#F1F5F9] text-center">
                                        <p className="text-base font-black text-[#0F172A] leading-none mb-1">0</p>
                                        <p className="text-[9px] font-bold text-[#64748B] uppercase tracking-tighter">Interviews</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Link to={`/jobs/${job._id}/applications`} className="flex-1 py-1.5 bg-[#0A66C2] text-white text-[11px] font-bold rounded-lg hover:bg-[#004182] transition-all text-center">
                                        Track Candidates
                                    </Link>
                                    <Link to={`/jobs/${job._id}/edit`} className="w-10 h-8 flex items-center justify-center bg-white border border-[#E2E8F0] text-[#64748B] rounded-lg hover:border-[#0A66C2] hover:text-[#0A66C2] transition-all">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // ─── JOBSEEKER LANDING ─────────────────────
    return (
        <div className="min-h-screen bg-[#F3F2EF]">
            {/* Hero / Search */}
            <div className="bg-gradient-to-tr from-blue-700 via-[#0A66C2] to-indigo-800 py-10 px-4 relative overflow-hidden">
                <div className="max-w-3xl mx-auto relative z-10 text-center">
                    <h1 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight animate-fade-up">Find Your Next Big Leap</h1>
                    <p className="text-blue-100/80 mb-6 text-sm animate-fade-up">Browse thousands of jobs matched to your professional profile.</p>

                    <form onSubmit={handleSearch} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-0 bg-white rounded-lg shadow-lg overflow-visible animate-fade-up">
                        <div className="flex items-center flex-1 gap-2 px-3 py-2.5">
                            <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)} placeholder="Search by title, skills, or company..." className="flex-1 bg-transparent text-sm outline-none text-gray-700" />
                            {searchInput && (
                                <button type="button" onClick={() => { setSearchInput(''); setSearch(''); setPage(1); }} className="text-gray-400 hover:text-gray-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            )}
                        </div>
                        <button type="submit" className="px-6 py-2.5 bg-[#0A66C2] text-white font-semibold text-sm hover:bg-[#004182] transition-colors rounded-b-lg sm:rounded-b-none sm:rounded-r-lg">Search</button>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
                {/* Horizontal Filters */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '20px',
                    background: '#fff',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '1px solid #E4E2DF',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                    position: 'relative',
                    zIndex: 10,
                }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', marginRight: '4px' }}>Filter:</span>
                    <DropdownFilter label="Job Type" options={['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance']} value={typeFilter} onChange={v => { setTypeFilter(v); setPage(1); }} />
                    <DropdownFilter label="Work Mode" options={['Onsite', 'Remote', 'Hybrid']} value={workModeFilter} onChange={v => { setWorkModeFilter(v); setPage(1); }} />
                    <DropdownFilter label="Experience" options={['Fresher', 'Junior', 'Mid', 'Senior', 'Lead']} value={expFilter} onChange={v => { setExpFilter(v); setPage(1); }} />
                    {hasFilters && (
                        <button
                            type="button"
                            onClick={clearFilters}
                            style={{ marginLeft: 'auto', fontSize: '12px', fontWeight: 700, color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                            ✕ Reset All
                        </button>
                    )}
                </div>

                {/* Suggested Jobs */}
                {!hasFilters && suggestedJobs.length > 0 && page === 1 && (
                    <div className="mb-6 animate-fade-in">
                        <div className="flex items-center gap-2 mb-4">
                            <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            <h2 className="text-sm font-bold text-[#191919]">Top Picks for You</h2>
                            <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full border border-emerald-100">Skill match</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {suggestedJobs.map(job => (
                                <JobCard key={job._id} job={job} onClick={() => navigate(`/jobs/${job._id}`)} />
                            ))}
                        </div>
                        <div className="mt-6 mb-4 border-b border-[#E4E2DF]"></div>
                    </div>
                )}

                {/* Main Results */}
                <div className="flex items-center justify-between mb-4">
                    <p className="text-xs text-[#666]">
                        {loading ? 'Loading...' : (
                            <>Showing <span className="text-[#191919] font-semibold">{total.toLocaleString()}</span> jobs</>
                        )}
                    </p>
                </div>

                {activeChips.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                        {activeChips.map((chip, i) => (
                            <button key={i} onClick={chip.clear} className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0A66C2] bg-blue-50 border border-blue-100 rounded-full hover:bg-blue-100 transition-all">
                                {chip.label}
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        ))}
                    </div>
                )}

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {[1, 2, 3, 4, 5, 6].map(n => <div key={n} className="skeleton h-56 w-full rounded-2xl" />)}
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="bg-white rounded-lg border border-[#E4E2DF] py-14 text-center shadow-sm">
                        <div className="w-14 h-14 mx-auto bg-[#F3F2EF] rounded-full flex items-center justify-center mb-4 border border-[#E4E2DF]">
                            <svg className="w-7 h-7 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        </div>
                        <h3 className="text-sm font-bold text-[#191919] mb-1">No matching jobs found</h3>
                        <p className="text-xs text-[#666] mb-5">Try adjusting your filters or search terms.</p>
                        {hasFilters && <button onClick={clearFilters} className="px-5 py-2 bg-[#191919] text-white text-sm font-semibold rounded-full hover:bg-black transition-all">Clear Filters</button>}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in">
                            {jobs.map(job => (
                                <JobCard key={job._id} job={job} onClick={() => navigate(`/jobs/${job._id}`)} />
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-3 mt-16 animate-fade-in">
                                <button disabled={page === 1} onClick={() => { setPage(p => p - 1); window.scrollTo(0, 0); }} className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-600 bg-white border border-slate-200 rounded-full hover:bg-slate-50 disabled:opacity-40 transition-all shadow-sm">
                                    Previous
                                </button>
                                <div className="flex gap-2">
                                    {[...Array(totalPages)].map((_, i) => (
                                        <button key={i} onClick={() => { setPage(i + 1); window.scrollTo(0, 0); }} className={`w-10 h-10 rounded-full text-sm font-bold transition-all ${page === i + 1 ? 'bg-[#0A66C2] text-white shadow-xl shadow-blue-500/20' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'}`}>
                                            {i + 1}
                                        </button>
                                    )).slice(Math.max(0, page - 3), Math.min(totalPages, page + 2))}
                                </div>
                                <button disabled={page === totalPages} onClick={() => { setPage(p => p + 1); window.scrollTo(0, 0); }} className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-600 bg-white border border-slate-200 rounded-full hover:bg-slate-50 disabled:opacity-40 transition-all shadow-sm">
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

/* ─── ROOT ───────────────────────────────────────── */
const JobList = () => {
    const { user, loading } = useContext(AuthContext);
    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--ca-bg)' }} className="min-h-screen flex items-center justify-center">
                <div className="w-10 h-10 rounded-full border-2 border-[#0A66C2] border-t-transparent animate-spin" />
            </div>
        );
    }
    return user ? <JobBrowser user={user} /> : <GuestLanding />;
};

export default JobList;