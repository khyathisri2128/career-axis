import React from 'react'
import Navbar from './Navbar'
import { Outlet, Link } from 'react-router-dom'

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--ca-bg)' }}>
            <Navbar />
            <main className="flex-1 w-full">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-[#E4E2DF] mt-auto">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col md:flex-row gap-8 md:gap-12">

                        {/* Brand */}
                        <div className="shrink-0">
                            <Link to="/" className="inline-flex items-center gap-1.5 mb-3 group">
                                <div className="w-8 h-8 rounded shrink-0 bg-[#0A66C2] flex items-center justify-center shadow-sm shadow-[#0A66C2]/20 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px] text-white" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 20h18" />
                                        <path d="M3 14l5-5 4 4 7-7" />
                                        <path d="M15 6h4v4" />
                                    </svg>
                                </div>
                                <div className="flex items-center tracking-tight">
                                    <span className="text-[22px] font-black text-[#191919]">Career</span>
                                    <span className="text-[22px] font-black text-[#0A66C2]">Axis</span>
                                </div>
                            </Link>
                            <p className="text-xs text-[#666] max-w-[180px] leading-relaxed">
                                Connecting talent with opportunity since 2024.
                            </p>
                        </div>

                        {/* Link groups */}
                        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-8">
                            <div>
                                <p className="text-xs font-bold text-[#191919] mb-3 uppercase tracking-wider">General</p>
                                <ul className="space-y-2">
                                    {['Sign Up', 'Sign In', 'Find Jobs', 'Post a Job'].map(l => (
                                        <li key={l}><a href="#" className="text-xs text-[#666] hover:text-[#0A66C2] hover:underline transition-colors">{l}</a></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#191919] mb-3 uppercase tracking-wider">Browse</p>
                                <ul className="space-y-2">
                                    {['Jobs', 'Companies', 'Salaries', 'Skills'].map(l => (
                                        <li key={l}><a href="#" className="text-xs text-[#666] hover:text-[#0A66C2] hover:underline transition-colors">{l}</a></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#191919] mb-3 uppercase tracking-wider">Company</p>
                                <ul className="space-y-2">
                                    {['About', 'Careers', 'Privacy', 'Terms', 'Contact'].map(l => (
                                        <li key={l}><a href="#" className="text-xs text-[#666] hover:text-[#0A66C2] hover:underline transition-colors">{l}</a></li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-[#E4E2DF] mt-8 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-[#666]">© {new Date().getFullYear()} CareerAxis. All rights reserved.</p>
                        <div className="flex gap-4">
                            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
                                <a key={l} href="#" className="text-xs text-[#666] hover:text-[#0A66C2] hover:underline transition-colors">{l}</a>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Layout