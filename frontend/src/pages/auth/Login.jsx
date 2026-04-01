import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const { login } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await login(email, password)
            navigate('/')
        } catch (err) {
            toast.error(err.response?.data?.error || err.response?.data?.msg || err.response?.data?.message || 'Invalid email or password.')
        } finally { setLoading(false) }
    }

    return (
        <div className="flex flex-col lg:flex-row min-h-screen lg:h-screen lg:overflow-hidden" style={{ backgroundColor: 'var(--ca-bg)' }}>
            {/* Left Branding Panel */}
            <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
                style={{ background: 'linear-gradient(160deg, #0A66C2 0%, #004182 100%)' }}>
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white" />
                    <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white" />
                </div>
                <div className="relative z-10">
                    <Link to="/" className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white tracking-tight">Career</span>
                        <span className="text-2xl font-extrabold text-blue-200 tracking-tight">Axis</span>
                    </Link>
                </div>
                <div className="relative z-10 space-y-6">
                    <h2 className="text-4xl font-extrabold text-white leading-tight">Your next big<br />opportunity awaits.</h2>
                    <p className="text-blue-100 text-base leading-relaxed max-w-sm">
                        Join thousands of professionals who have found their dream jobs through CareerAxis.
                    </p>
                    <div className="grid grid-cols-3 gap-3 pt-2">
                        {[{ num: '50K+', label: 'Active Jobs' }, { num: '10K+', label: 'Companies' }, { num: '98%', label: 'Success Rate' }].map(s => (
                            <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
                                <p className="text-xl font-extrabold text-white">{s.num}</p>
                                <p className="text-[10px] text-blue-200 mt-0.5 font-medium">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="relative z-10 text-blue-200 text-xs">© {new Date().getFullYear()} CareerAxis</p>
            </div>

            {/* Right Form Panel */}
            <div className="w-full lg:w-7/12 xl:w-1/2 flex items-center justify-center p-6 sm:p-10 bg-white lg:h-full lg:overflow-hidden">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="lg:hidden mb-8 text-center">
                        <Link to="/" className="inline-flex items-baseline gap-0">
                            <span className="text-2xl font-extrabold text-[#0A66C2]">Career</span>
                            <span className="text-2xl font-extrabold text-[#004182]">Axis</span>
                        </Link>
                    </div>

                    <div className="mb-7">
                        <h1 className="text-2xl font-bold text-[#191919]">Sign in</h1>
                        <p className="text-sm text-[#666] mt-1.5 font-medium">
                            Stay updated on your professional world
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="ca-label">Email address</label>
                            <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                                placeholder="you@example.com" className="ca-input rounded-md" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="ca-label mb-0">Password</label>
                                <Link to="/forgot-password" size="xs" className="text-xs text-[#0A66C2] font-semibold hover:underline transition-all">Forgot password?</Link>
                            </div>
                            <div className="relative">
                                <input type={showPassword ? 'text' : 'password'} required value={password}
                                    onChange={e => setPassword(e.target.value)} placeholder="Min. 6 characters"
                                    className="ca-input rounded-md pr-10" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#191919]">
                                    {showPassword
                                        ? <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59" /></svg>
                                        : <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    }
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full py-3 bg-[#0A66C2] hover:bg-[#004182] text-white font-bold rounded-full text-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
                            {loading && <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>

                        <div className="relative mt-4">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#E4E2DF]" /></div>
                            <div className="relative flex justify-center"><span className="px-3 bg-white text-xs text-[#999] uppercase tracking-wider">or</span></div>
                        </div>

                        <Link to="/register"
                            className="flex items-center justify-center w-full py-2.5 border border-[#0A66C2] text-[#0A66C2] text-sm font-bold rounded-full hover:bg-blue-50 transition-all">
                            Join now
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login