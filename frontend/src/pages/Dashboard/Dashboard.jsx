import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { Link } from 'react-router-dom'

const Dashboard = () => {
    const { user } = useContext(AuthContext)

    if (user?.role === 'recruiter') {
        window.location.replace('/recruiter')
        return null
    }
    if (user?.role === 'admin') {
        window.location.replace('/admin')
        return null
    }

    return (
        <div style={{ backgroundColor: 'var(--ca-bg)' }} className="min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6">
                    <h1 className="text-xl font-bold text-[#191919]">Welcome back, {user?.name?.split(' ')[0]}</h1>
                    <p className="text-sm text-[#666] mt-0.5">Here's a summary of your job search activity</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {[
                        { label: 'Applications', to: '/my-applications', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', color: 'bg-[#EEF3F8] text-[#0A66C2]' },
                        { label: 'Browse Jobs', to: '/jobs', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', color: 'bg-[#E9F5EE] text-[#057642]' },
                        { label: 'My Profile', to: '/profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', color: 'bg-[#F0EBF8] text-[#6E3DC2]' },
                    ].map(c => (
                        <Link key={c.label} to={c.to}
                            className="bg-white border border-[#E4E2DF] rounded-lg p-5 hover:border-[#0A66C2] hover:shadow-md transition-all group flex items-center gap-4">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${c.color}`}>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={c.icon} />
                                </svg>
                            </div>
                            <span className="font-semibold text-[#191919] group-hover:text-[#0A66C2] transition-colors">{c.label}</span>
                            <svg className="w-4 h-4 text-[#999] ml-auto group-hover:text-[#0A66C2] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    ))}
                </div>

                <div className="bg-white border border-[#E4E2DF] rounded-lg p-6">
                    <h2 className="text-base font-bold text-[#191919] mb-4">Complete your profile</h2>
                    <p className="text-sm text-[#666] mb-4">A complete profile helps recruiters find you faster and increases your chances of getting hired.</p>
                    <Link to="/profile" className="inline-flex items-center gap-2 px-5 py-2 bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-bold rounded-full transition-colors">
                        Update Profile
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Dashboard