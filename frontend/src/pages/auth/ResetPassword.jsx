import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const ResetPassword = () => {
    const { state } = useLocation();
    const [email, setEmail] = useState(state?.email || '');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/auth/reset-password', { email, otp, newPassword });
            toast.success('Password reset successful! You can now sign in.');
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Invalid or expired code.');
        } finally {
            setLoading(false);
        }
    };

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
                    <h2 className="text-4xl font-extrabold text-white leading-tight">Create your new<br />secure password.</h2>
                    <p className="text-blue-100 text-base leading-relaxed max-w-sm">
                        Use the 6-digit code we sent you to securely change your password and get back into your account.
                    </p>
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
                        <h1 className="text-2xl font-bold text-[#191919]">Set New Password</h1>
                        <p className="text-sm text-[#666] mt-1.5">
                            Check your email for the 6-digit reset code and enter a new secure password.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!state?.email && (
                            <div>
                                <label className="ca-label">Email address</label>
                                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                                    placeholder="you@example.com" className="ca-input rounded-md" />
                            </div>
                        )}
                        <div>
                            <label className="ca-label">6-Digit Reset Code</label>
                            <input type="text" maxLength="6" required value={otp} onChange={e => setOtp(e.target.value)}
                                placeholder="123456" className="ca-input rounded-md text-center tracking-[8px] font-bold text-lg" />
                        </div>
                        <div>
                            <label className="ca-label">New Password</label>
                            <input type="password" required minLength="6" value={newPassword}
                                onChange={e => setNewPassword(e.target.value)} placeholder="Min. 6 characters"
                                className="ca-input rounded-md" />
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full py-3 bg-[#0A66C2] hover:bg-[#004182] text-white font-bold rounded-full text-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2 mt-2">
                            {loading && <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
                            {loading ? 'Changing password...' : 'Reset Password'}
                        </button>

                        <div className="text-center mt-6">
                            <button type="button" onClick={() => navigate('/forgot-password')} className="text-sm font-semibold text-[#0A66C2] hover:underline flex items-center justify-center gap-1.5">
                                Resend Code
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
