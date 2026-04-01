import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'jobseeker', companyName: '', skills: '', experience: '' });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await register({
                ...formData,
                skills: formData.skills ? formData.skills.split(',').map(s => s.trim()) : [],
                experience: formData.experience ? Number(formData.experience) : 0,
            });
            toast.success('Account created! Please verify your email.');
            navigate('/verify');
        } catch (err) {
            toast.error(err.response?.data?.error || err.response?.data?.msg || err.response?.data?.message || 'Registration failed.');
        } finally { setLoading(false); }
    };

    return (
        <div className="flex flex-col lg:flex-row min-h-screen lg:h-screen lg:overflow-hidden" style={{ backgroundColor: 'var(--ca-bg)' }}>
            {/* Left Branding */}
            <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
                style={{ background: 'linear-gradient(160deg, #0A66C2 0%, #004182 100%)' }}>
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-white" />
                    <div className="absolute -bottom-20 -left-10 w-80 h-80 rounded-full bg-white" />
                </div>
                <div className="relative z-10">
                    <Link to="/" className="flex items-baseline">
                        <span className="text-2xl font-extrabold text-white tracking-tight">Career</span>
                        <span className="text-2xl font-extrabold text-blue-200 tracking-tight">Axis</span>
                    </Link>
                </div>
                <div className="relative z-10 space-y-5">
                    <h2 className="text-4xl font-extrabold text-white leading-tight">Start your journey<br />to success.</h2>
                    <p className="text-blue-100 text-base leading-relaxed">Create your free profile and get discovered by top employers.</p>
                    <div className="space-y-3 pt-2">
                        {[
                            { d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Smart Job Matching', desc: 'AI-powered recommendations based on your skills' },
                            { d: 'M13 10V3L4 14h7v7l9-11h-7z', title: 'Apply in One Click', desc: 'Your profile is your resume — apply instantly' },
                            { d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'Track Applications', desc: 'See real-time status updates from recruiters' },
                        ].map(f => (
                            <div key={f.title} className="flex gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/20">
                                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.d} />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-white text-xs">{f.title}</p>
                                    <p className="text-blue-200 text-xs mt-0.5">{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="relative z-10 text-blue-200 text-xs">© {new Date().getFullYear()} CareerAxis</p>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-7/12 xl:w-1/2 flex flex-col items-center p-6 sm:p-10 bg-white lg:h-full lg:overflow-y-auto">
                <div className="w-full max-w-md pt-8 lg:pt-12 pb-20">
                    <div className="lg:hidden mb-8 text-center">
                        <Link to="/"><span className="text-2xl font-extrabold text-[#0A66C2]">Career</span><span className="text-2xl font-extrabold text-[#004182]">Axis</span></Link>
                    </div>

                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-[#191919]">Create account</h1>
                        <p className="text-sm text-[#666] mt-1.5">Already on CareerAxis? <Link to="/login" className="text-[#0A66C2] font-semibold hover:underline">Sign in</Link></p>
                    </div>

                    {/* Role Selector */}
                    <div className="flex gap-2 p-1 bg-[#F3F2EF] rounded-full mb-5">
                        {[
                            { val: 'jobseeker', label: 'Job Seeker', d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
                            { val: 'recruiter', label: 'Recruiter', d: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
                        ].map(r => (
                            <button key={r.val} type="button" onClick={() => setFormData(f => ({ ...f, role: r.val }))}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-sm font-semibold transition-all ${
                                    formData.role === r.val ? 'bg-white text-[#0A66C2] shadow-sm' : 'text-[#666] hover:text-[#191919]'
                                }`}>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={r.d} />
                                </svg>
                                {r.label}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="ca-label">Full Name</label>
                            <input type="text" name="name" required value={formData.name} onChange={handleChange}
                                placeholder="John Doe" className="ca-input rounded-md" />
                        </div>
                        <div>
                            <label className="ca-label">Email address</label>
                            <input type="email" name="email" required value={formData.email} onChange={handleChange}
                                placeholder="john@example.com" className="ca-input rounded-md" />
                        </div>
                        <div>
                            <label className="ca-label">Password</label>
                            <div className="relative">
                                <input type={showPassword ? 'text' : 'password'} name="password" required minLength={6}
                                    value={formData.password} onChange={handleChange} placeholder="Min. 6 characters"
                                    className="ca-input rounded-md pr-10" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#191919]">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        {showPassword
                                            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59" />
                                            : <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></>
                                        }
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Recruiter extra */}
                        {formData.role === 'recruiter' && (
                            <div className="p-4 bg-[#EEF3F8] rounded-lg border border-[#dce6f0]">
                                <p className="text-xs font-bold text-[#0A66C2] uppercase tracking-wider mb-3">Company Information</p>
                                <div>
                                    <label className="ca-label">Company Name</label>
                                    <input type="text" name="companyName" required value={formData.companyName} onChange={handleChange}
                                        placeholder="Acme Corp" className="ca-input rounded-md bg-white" />
                                </div>
                            </div>
                        )}

                        {/* Jobseeker extra */}
                        {formData.role === 'jobseeker' && (
                            <div className="p-4 bg-[#F0EBF8] rounded-lg border border-purple-100">
                                <p className="text-xs font-bold text-purple-700 uppercase tracking-wider mb-3">Professional Details</p>
                                <div className="space-y-3">
                                    <div>
                                        <label className="ca-label">Top Skills <span className="text-[#999] font-normal">(comma separated)</span></label>
                                        <input type="text" name="skills" value={formData.skills} onChange={handleChange}
                                            placeholder="React, Node.js, Python" className="ca-input rounded-md bg-white" />
                                    </div>
                                    <div>
                                        <label className="ca-label">Years of Experience</label>
                                        <input type="number" name="experience" min="0" value={formData.experience} onChange={handleChange}
                                            placeholder="e.g. 3" className="ca-input rounded-md bg-white w-32" />
                                    </div>
                                </div>
                            </div>
                        )}

                        <button type="submit" disabled={loading}
                            className="w-full py-3 bg-[#0A66C2] hover:bg-[#004182] text-white font-bold rounded-full text-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                            {loading && <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
                            {loading ? 'Creating account...' : 'Agree & Join'}
                        </button>
                        <p className="text-center text-xs text-[#999]">
                            By clicking Agree & Join, you agree to the CareerAxis <a href="#" className="text-[#0A66C2] hover:underline">User Agreement</a> and <a href="#" className="text-[#0A66C2] hover:underline">Privacy Policy</a>.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;