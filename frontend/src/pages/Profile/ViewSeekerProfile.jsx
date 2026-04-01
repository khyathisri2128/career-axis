import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const Section = ({ title, children }) => (
    <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100/80 overflow-hidden mb-6 transition-all duration-300 hover:shadow-md">
        <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50 backdrop-blur-sm">
            <h2 className="text-lg font-bold text-gray-800 tracking-tight">{title}</h2>
        </div>
        <div className="p-6">{children}</div>
    </div>
);

const ViewSeekerProfile = () => {
    const { id } = useParams();
    const [seeker, setSeeker] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get(`/users/seekers/${id}`);
                setSeeker(res.data);
            } catch { toast.error('Failed to load profile.'); }
            finally { setLoading(false); }
        };
        fetch();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-[3px] border-blue-600 border-t-transparent animate-spin shadow-lg" />
        </div>
    );

    if (!seeker) return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
            <div className="text-center">
                <p className="text-xl font-bold text-gray-800">Profile not found</p>
                <Link to="/jobs" className="mt-4 px-6 py-2.5 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors inline-block shadow-sm">Back to Jobs</Link>
            </div>
        </div>
    );

    const initials = seeker.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
    const avatarUrl = seeker.avatar ? `/api/files/avatar/${seeker.avatar}` : null;

    return (
        <div className="min-h-screen bg-[#F5F7FA] pb-16 pt-8 font-sans transition-all duration-300">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

                {/* Hero / Cover / Avatar */}
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
                    <div className="h-44 sm:h-56 relative bg-gradient-to-tr from-blue-700 via-[#0A66C2] to-indigo-800">
                        <div className="absolute inset-0 bg-white/5 mix-blend-overlay backdrop-blur-3xl"></div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    </div>
                    
                    <div className="px-6 sm:px-10 pb-8 relative">
                        {/* Avatar container */}
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-20 sm:-mt-24 mb-6 gap-6 relative z-10">
                            
                            <div className="relative inline-block">
                                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white p-[6px] shadow-lg">
                                    <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-[#0A66C2] to-blue-800 flex items-center justify-center text-white font-extrabold text-5xl relative">
                                        {avatarUrl ? (
                                            <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                                        ) : (
                                            initials
                                        )}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex gap-3">
                                 <Link to="/jobs" className="px-6 py-2.5 border-2 border-gray-200 bg-white text-gray-700 text-sm font-bold rounded-full hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
                                    Back to Candidates
                                 </Link>
                            </div>
                        </div>

                        {/* Basic Info */}
                        <div className="mt-2 pl-2">
                            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#191919] tracking-tight">{seeker.name}</h1>
                            {seeker.headline && <p className="text-lg text-gray-600 font-medium mt-1.5 leading-snug">{seeker.headline}</p>}
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-5 text-[13px] text-gray-600 font-semibold uppercase tracking-wide">
                                {seeker.location && (
                                    <span className="flex items-center gap-1.5 text-gray-500">
                                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        {seeker.location}
                                    </span>
                                )}
                                {seeker.phone && (
                                    <>
                                        <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                                        <span className="flex items-center gap-1.5 text-gray-500">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                            {seeker.phone}
                                        </span>
                                    </>
                                )}
                                {seeker.experience > 0 && (
                                    <>
                                        <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                                        <span className="flex items-center gap-1.5 text-indigo-600 font-bold">
                                            {seeker.experience} Yrs Exp.
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        
                        {/* Resume / CV Section */}
                        {seeker.resumeFileId && (
                            <Section title="Resume Document">
                                <div className="bg-slate-50/70 rounded-2xl p-6 border border-dashed border-gray-300/80 flex flex-col sm:flex-row items-center gap-5 justify-between transition-colors hover:bg-slate-50 hover:border-blue-200">
                                    <div className="flex items-center gap-5 w-full sm:w-auto overflow-hidden">
                                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm bg-red-50 text-red-500 border border-red-100">
                                            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-[15px] font-bold text-gray-800 truncate" title={seeker.resumeFileId}>
                                                {seeker.resumeFileId.replace(/^resume_[a-f0-9]+_\d+_/, '')}
                                            </h3>
                                            <p className="text-[13px] text-green-600 font-bold mt-1 flex items-center gap-1.5 bg-green-50 px-2 py-0.5 rounded-md inline-flex">
                                                 Provided Resume
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 mt-2 sm:mt-0">
                                        <a href={`/api/files/resume/${seeker.resumeFileId}`} target="_blank" rel="noreferrer" className="flex-1 sm:flex-none text-center px-6 py-2.5 bg-[#0A66C2] text-white text-sm font-bold rounded-xl hover:bg-blue-800 shadow-md shadow-blue-600/20 transition-all focus:ring-2 focus:ring-blue-100 inline-flex items-center justify-center gap-2">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                                View PDF
                                        </a>
                                    </div>
                                </div>
                            </Section>
                        )}

                        {/* About */}
                        {seeker.bio && (
                            <Section title="About">
                                <div className="text-[15px] text-gray-700 leading-relaxed font-medium whitespace-pre-wrap pl-1">
                                    {seeker.bio}
                                </div>
                            </Section>
                        )}

                        {/* Skills */}
                        {seeker.skills?.length > 0 && (
                            <Section title="Skills">
                                <div className="flex flex-wrap gap-2.5">
                                    {seeker.skills.map(s => (
                                        <span key={s} className="px-4 py-1.5 text-[13px] bg-sky-50 text-sky-700 border border-sky-100/60 rounded-lg font-bold shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors cursor-default whitespace-nowrap">
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </Section>
                        )}
                        
                        {/* Education */}
                        {seeker.education?.length > 0 && (
                            <Section title="Education">
                                <div className="space-y-5">
                                    {seeker.education.map((edu, i) => (
                                        <div key={i} className="flex gap-4 p-4 rounded-xl bg-gray-50/50 border border-gray-100">
                                            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-gray-500 shrink-0 border border-gray-100">
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-sm font-extrabold text-gray-900">{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>
                                                <p className="text-xs font-bold text-gray-600 mt-0.5">{edu.institution}</p>
                                                {(edu.startYear || edu.endYear) && (
                                                    <p className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">{edu.startYear} – {edu.endYear || 'Present'}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Section>
                        )}

                    </div>
                    
                    {/* Sidebar */}
                    <div className="space-y-6">
                        
                        {/* Social Links */}
                        <Section title="Social Networks">
                            <div className="space-y-3.5">
                                {[
                                    { key: 'linkedin', label: 'LinkedIn', color: 'bg-[#0A66C2]/10 text-[#0A66C2]', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
                                    { key: 'github', label: 'GitHub', color: 'bg-gray-100 text-gray-800', icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' },
                                    { key: 'portfolio', label: 'Portfolio', color: 'bg-indigo-50 text-indigo-600', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9' },
                                ].map(link => {
                                    const url = seeker.socialLinks?.[link.key];
                                    if (!url) return null;
                                    return (
                                        <a key={link.key} href={url} target="_blank" rel="noreferrer" 
                                           className={`flex items-center gap-3.5 p-3.5 rounded-2xl transition-all bg-white border border-gray-100 shadow-sm hover:shadow hover:border-[#0A66C2]/40 group`}>
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${link.color}`}>
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d={link.icon} />
                                                </svg>
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-[13px] font-extrabold text-gray-900">{link.label}</p>
                                                <p className={`text-[12px] truncate font-bold mt-0.5 text-[#0A66C2] group-hover:underline`}>
                                                    {url.replace(/^https?:\/\//, '')}
                                                </p>
                                            </div>
                                            <svg className="w-4 h-4 text-gray-300 group-hover:text-[#0A66C2] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                        </a>
                                    );
                                })}
                                {!seeker.socialLinks?.linkedin && !seeker.socialLinks?.github && !seeker.socialLinks?.portfolio && (
                                    <p className="text-sm text-gray-400 italic text-center p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">No social links provided.</p>
                                )}
                            </div>
                        </Section>
                        
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewSeekerProfile;