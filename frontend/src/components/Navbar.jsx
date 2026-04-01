import React, { useContext, useState, useRef, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import api from '../utils/api'

const Navbar = () => {
    const { user, logout } = useContext(AuthContext)
    const navigate = useNavigate()
    const location = useLocation()
    const [mobileOpen, setMobileOpen] = useState(false)
    const [dropOpen, setDropOpen] = useState(false)
    const [unreadCount, setUnreadCount] = useState(0)
    const dropRef = useRef(null)

    // Fetch notifications
    useEffect(() => {
        if (user) {
            const fetchNotifs = async () => {
                try {
                    const { data } = await api.get('/notifications');
                    setUnreadCount(data.filter(n => !n.isRead).length);
                } catch (e) { console.error('Failed to fetch notifications'); }
            };
            fetchNotifs();
            // Optional: poll every minute
            const interval = setInterval(fetchNotifs, 60000);
            return () => clearInterval(interval);
        }
    }, [user]);

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false) }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    // Close mobile menu on route change
    useEffect(() => { setMobileOpen(false); setDropOpen(false) }, [location.pathname])

    const handleLogout = async () => { await logout(); navigate('/login') }
    const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'

    const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/')

    // Nav items per role
    const navLinks = user ? [
        { to: '/jobs', label: 'Jobs', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', show: true },
        { to: '/my-applications', label: 'Applications', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', show: user?.role === 'jobseeker' },
        { to: '/jobs/create', label: 'Post Job', icon: 'M12 4v16m8-8H4', show: user?.role === 'recruiter' },
        { to: '/recruiter', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', show: user?.role === 'recruiter' },
        { to: '/admin', label: 'Admin', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', show: user?.role === 'admin' },
    ].filter(l => l.show) : []

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-[#E4E2DF] shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14">

                    {/* Logo */}
                    <div className="flex items-center gap-4 lg:gap-8">
                        <Link to="/" className="shrink-0 flex items-center gap-1.5 group">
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

    
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center">
                        {user ? (
                            <div className="flex items-center">
                                {/* Nav Icon Links */}
                                {navLinks.map(link => (
                                    <Link key={link.to} to={link.to}
                                        className={`flex flex-col items-center justify-center px-3 lg:px-4 py-2 text-xs font-medium transition-colors min-w-[60px] border-b-2 ${
                                            isActive(link.to)
                                                ? 'border-[#0A66C2] text-[#0A66C2]'
                                                : 'border-transparent text-[#666] hover:text-[#0A66C2] hover:border-[#0A66C2]'
                                        }`}>
                                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={link.icon} />
                                        </svg>
                                        {link.label}
                                    </Link>
                                ))}

                                {/* Notifications Icon */}
                                <Link to="/notifications"
                                    className={`relative flex flex-col items-center justify-center px-3 lg:px-4 py-2 text-xs font-medium transition-colors min-w-[60px] border-b-2 ${
                                        isActive('/notifications')
                                            ? 'border-[#0A66C2] text-[#0A66C2]'
                                            : 'border-transparent text-[#666] hover:text-[#0A66C2] hover:border-[#0A66C2]'
                                    }`}>
                                    <div className="relative">
                                        <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                        {unreadCount > 0 && (
                                            <span className="absolute -top-1 -right-1.5 bg-[#B00020] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-white">
                                                {unreadCount > 9 ? '9+' : unreadCount}
                                            </span>
                                        )}
                                    </div>
                                    Alerts
                                </Link>

                                {/* Divider */}
                                <div className="w-px h-8 bg-[#E4E2DF] mx-2" />

                                {/* Avatar + Dropdown */}
                                <div className="relative" ref={dropRef}>
                                    <button onClick={() => setDropOpen(!dropOpen)}
                                        className={`flex flex-col items-center px-3 py-2 text-xs font-medium transition-colors border-b-2 min-w-[60px] ${
                                            isActive('/profile') ? 'border-[#0A66C2] text-[#0A66C2]' : 'border-transparent text-[#666] hover:text-[#0A66C2] hover:border-[#0A66C2]'
                                        }`}>
                                        {user?.avatar ? (
                                            <img src={`/api/files/avatar/${user.avatar}`} alt="Avatar" className="w-6 h-6 rounded-full object-cover mb-0.5 border border-[#E4E2DF]" />
                                        ) : (
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#0A66C2] to-[#004182] flex items-center justify-center text-white text-[10px] font-bold mb-0.5">
                                                {initials}
                                            </div>
                                        )}
                                        <span className="flex items-center gap-0.5">
                                            Me
                                            <svg className={`w-3 h-3 transition-transform ${dropOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </span>
                                    </button>

                                    {dropOpen && (
                                        <div className="absolute right-0 top-full mt-1 w-64 bg-white rounded-lg shadow-xl border border-[#E4E2DF] overflow-hidden animate-slide-down z-50">
                                            {/* User Info */}
                                            <div className="p-4 flex gap-3 items-center border-b border-[#E4E2DF]">
                                                {user?.avatar ? (
                                                    <img src={`/api/files/avatar/${user.avatar}`} alt="Avatar" className="w-14 h-14 rounded-full object-cover shrink-0 border-2 border-white shadow-sm" />
                                                ) : (
                                                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0A66C2] to-[#004182] flex items-center justify-center text-white font-bold text-lg shrink-0">
                                                        {initials}
                                                    </div>
                                                )}
                                                <div className="min-w-0">
                                                    <p className="font-bold text-sm text-[#191919] truncate">{user.name}</p>
                                                    <p className="text-xs text-[#666] capitalize">{user.role}</p>
                                                    <Link to="/profile" onClick={() => setDropOpen(false)}
                                                        className="text-xs text-[#0A66C2] font-semibold hover:underline mt-0.5 block">
                                                        View Profile
                                                    </Link>
                                                </div>
                                            </div>
                                            {/* Account */}
                                            <div className="py-1">
                                                <p className="px-4 py-2 text-xs font-bold text-[#191919] uppercase tracking-wider">Account</p>
                                                <Link to="/profile" onClick={() => setDropOpen(false)}
                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#333] hover:bg-[#F3F2EF] transition-colors">
                                                    <svg className="w-4 h-4 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                    </svg>
                                                    My Profile
                                                </Link>
                                                <Link to="/dashboard" onClick={() => setDropOpen(false)}
                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#333] hover:bg-[#F3F2EF] transition-colors">
                                                    <svg className="w-4 h-4 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                                    </svg>
                                                    Dashboard
                                                </Link>
                                            </div>
                                            <div className="border-t border-[#E4E2DF] py-1">
                                                <button onClick={handleLogout}
                                                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[#B00020] hover:bg-[#FFF0F0] transition-colors">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                    </svg>
                                                    Sign Out
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link to="/login" className="px-4 py-1.5 text-sm font-semibold text-[#0A66C2] border border-[#0A66C2] rounded-full hover:bg-[#EEF3F8] transition-colors">
                                    Sign in
                                </Link>
                                <Link to="/register" className="px-4 py-1.5 text-sm font-semibold text-white bg-[#0A66C2] rounded-full hover:bg-[#004182] transition-colors">
                                    Join now
                                </Link>
                            </div>
                        )}

                        {/* Mobile toggle */}
                        <button onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden p-2 text-[#666] hover:text-[#191919] hover:bg-[#F3F2EF] rounded-md transition-colors ml-2"
                            aria-label="Menu">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileOpen
                                    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                }
                            </svg>
                        </button>
                    </div>

                    {/* Mobile hamburger (right side) */}
                    <button onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 text-[#666] hover:bg-[#F3F2EF] rounded-md transition-colors"
                        aria-label="Menu">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileOpen
                                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            }
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-white border-t border-[#E4E2DF] animate-slide-down shadow-lg">
                    {user ? (
                        <>
                            {/* User header */}
                            <div className="px-4 py-4 flex gap-3 items-center border-b border-[#E4E2DF] bg-[#F9F8F6]">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0A66C2] to-[#004182] flex items-center justify-center text-white font-bold text-base shrink-0">
                                    {initials}
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-[#191919]">{user.name}</p>
                                    <p className="text-xs text-[#666] capitalize">{user.role}</p>
                                </div>
                            </div>
                            {/* Links */}
                            <div className="py-2">
                                {navLinks.map(link => (
                                    <Link key={link.to} to={link.to}
                                        className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                                            isActive(link.to) ? 'text-[#0A66C2] bg-[#EEF3F8]' : 'text-[#333] hover:bg-[#F3F2EF]'
                                        }`}>
                                        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={link.icon} />
                                        </svg>
                                        {link.label}
                                    </Link>
                                ))}
                                <Link to="/profile" className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${isActive('/profile') ? 'text-[#0A66C2] bg-[#EEF3F8]' : 'text-[#333] hover:bg-[#F3F2EF]'}`}>
                                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    My Profile
                                </Link>
                            </div>
                            <div className="border-t border-[#E4E2DF] px-4 py-3">
                                <button onClick={handleLogout}
                                    className="flex items-center gap-3 w-full text-sm font-semibold text-[#B00020] py-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                    </svg>
                                    Sign Out
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="px-4 py-4 flex flex-col gap-3">
                            <Link to="/login" className="w-full text-center py-2.5 text-sm font-semibold text-[#0A66C2] border border-[#0A66C2] rounded-full hover:bg-[#EEF3F8] transition-colors">
                                Sign in
                            </Link>
                            <Link to="/register" className="w-full text-center py-2.5 text-sm font-semibold text-white bg-[#0A66C2] rounded-full hover:bg-[#004182] transition-colors">
                                Join now
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    )
}

export default Navbar