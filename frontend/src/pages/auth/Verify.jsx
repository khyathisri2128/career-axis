import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../../utils/api'

const Verify = () => {
    const [email, setEmail] = useState('')
    const [otp, setOtp] = useState('')
    const [loading, setLoading] = useState(false)
    const [resending, setResending] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await api.post('/auth/verify', { email, otp })
            toast.success('Email verified! You can now sign in.')
            navigate('/login')
        } catch (err) {
            toast.error(err.response?.data?.error || err.response?.data?.msg || 'Invalid OTP or email.')
        } finally { setLoading(false) }
    }

    const handleResend = async () => {
        if (!email) { toast.error('Enter your email first.'); return }
        setResending(true)
        try {
            await api.post('/auth/resend-otp', { email })
            toast.success('OTP resent to your email.')
        } catch (err) {
            toast.error(err.response?.data?.msg || 'Failed to resend OTP.')
        } finally { setResending(false) }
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
                    <h2 className="text-4xl font-extrabold text-white leading-tight">Secure your account.<br />Verify your email.</h2>
                    <p className="text-blue-100 text-base leading-relaxed max-w-sm">
                        Just one more step to join thousands of professionals finding their dream jobs through CareerAxis.
                    </p>
                    <div className="grid grid-cols-3 gap-3 pt-2">
                        {[{ num: '100%', label: 'Secure' }, { num: 'Fast', label: 'Verification' }, { num: '24/7', label: 'Support' }].map(s => (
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
                        <div className="w-14 h-14 bg-[#EEF3F8] rounded-full flex items-center justify-center mb-5">
                            <svg className="w-7 h-7 text-[#0A66C2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-[#191919]">Verify your email</h1>
                        <p className="text-sm text-[#666] mt-1.5">
                            Enter the OTP we sent to your email address to activate your account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="ca-label">Email address</label>
                            <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                                placeholder="you@example.com" className="ca-input rounded-md" />
                        </div>
                        <div>
                            <label className="ca-label">OTP Code</label>
                            <input type="text" required value={otp} onChange={e => setOtp(e.target.value)}
                                placeholder="6-digit code" maxLength={6}
                                className="ca-input rounded-md tracking-[0.4em] text-center font-bold text-lg"
                                inputMode="numeric" />
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full py-3 bg-[#0A66C2] hover:bg-[#004182] text-white font-bold rounded-full text-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
                            {loading && <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
                            {loading ? 'Verifying...' : 'Verify Email'}
                        </button>

                        <div className="text-center pt-2">
                            <button type="button" onClick={handleResend} disabled={resending}
                                className="text-sm text-[#0A66C2] font-semibold hover:underline disabled:opacity-60">
                                {resending ? 'Sending...' : "Didn't receive it? Resend OTP"}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-[#E4E2DF] text-center">
                        <Link to="/login" className="text-sm text-[#666] hover:text-[#0A66C2] hover:underline font-medium">Back to sign in</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Verify