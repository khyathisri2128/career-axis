import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const CreateJob = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        salary: '',
        type: 'Full-time',
        workMode: 'Onsite',
        experienceLevel: 'Mid',
        skills: '',
        tags: '',
        deadline: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/jobs', {
                ...formData,
                skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
                tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
                deadline: formData.deadline || null
            });
            toast.success('Job posted successfully!');
            navigate('/recruiter');
        } catch (err) {
            const msg = err.response?.data?.msg || 'Failed to post job. Please try again.';
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const inputClass = "block w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm text-gray-900 placeholder-gray-400";
    const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";

    return (
        <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6">
            <div className="mb-8">
                <button onClick={() => navigate('/recruiter')} className="group inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors mb-4">
                    <svg className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Dashboard
                </button>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Post a New Job</h1>
                <p className="text-gray-500 mt-1 text-sm">Fill in the details below to attract the right candidates.</p>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Section 1: Basic Info */}
                    <div className="p-6 sm:p-8 border-b border-gray-100">
                        <h2 className="text-base font-bold text-gray-900 mb-5 flex items-center gap-2">
                            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                            Basic Information
                        </h2>
                        <div className="space-y-5">
                            <div>
                                <label className={labelClass}>Job Title <span className="text-red-500">*</span></label>
                                <input type="text" name="title" className={inputClass} placeholder="e.g. Senior React Developer"
                                    value={formData.title} onChange={handleChange} required />
                            </div>
                            <div>
                                <label className={labelClass}>Job Description <span className="text-red-500">*</span></label>
                                <textarea name="description" rows="6" className={`${inputClass} resize-y`}
                                    placeholder="Describe the role, responsibilities, and what you're looking for..."
                                    value={formData.description} onChange={handleChange} required />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className={labelClass}>Location <span className="text-red-500">*</span></label>
                                    <input type="text" name="location" className={inputClass} placeholder="e.g. Bangalore, India"
                                        value={formData.location} onChange={handleChange} required />
                                </div>
                                <div>
                                    <label className={labelClass}>Salary Range</label>
                                    <input type="text" name="salary" className={inputClass} placeholder="e.g. ₹8-12 LPA or Not disclosed"
                                        value={formData.salary} onChange={handleChange} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Job Details */}
                    <div className="p-6 sm:p-8 border-b border-gray-100">
                        <h2 className="text-base font-bold text-gray-900 mb-5 flex items-center gap-2">
                            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                            Job Details
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            <div>
                                <label className={labelClass}>Job Type <span className="text-red-500">*</span></label>
                                <select name="type" className={inputClass} value={formData.type} onChange={handleChange}>
                                    <option>Full-time</option>
                                    <option>Part-time</option>
                                    <option>Contract</option>
                                    <option>Internship</option>
                                    <option>Freelance</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Work Mode</label>
                                <select name="workMode" className={inputClass} value={formData.workMode} onChange={handleChange}>
                                    <option>Onsite</option>
                                    <option>Remote</option>
                                    <option>Hybrid</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Experience Level</label>
                                <select name="experienceLevel" className={inputClass} value={formData.experienceLevel} onChange={handleChange}>
                                    <option>Fresher</option>
                                    <option>Junior</option>
                                    <option>Mid</option>
                                    <option>Senior</option>
                                    <option>Lead</option>
                                </select>
                            </div>
                        </div>
                        <div className="mt-5">
                            <label className={labelClass}>Application Deadline</label>
                            <input type="date" name="deadline" className={inputClass}
                                min={new Date().toISOString().split('T')[0]}
                                value={formData.deadline} onChange={handleChange} />
                        </div>
                    </div>

                    {/* Section 3: Skills & Tags */}
                    <div className="p-6 sm:p-8 border-b border-gray-100">
                        <h2 className="text-base font-bold text-gray-900 mb-5 flex items-center gap-2">
                            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                            Skills &amp; Tags
                        </h2>
                        <div className="space-y-5">
                            <div>
                                <label className={labelClass}>Required Skills (comma separated)</label>
                                <input type="text" name="skills" className={inputClass}
                                    placeholder="e.g. React, Node.js, MongoDB, TypeScript"
                                    value={formData.skills} onChange={handleChange} />
                                <p className="mt-1.5 text-xs text-gray-500">Separate multiple skills with commas</p>
                            </div>
                            <div>
                                <label className={labelClass}>Tags (comma separated)</label>
                                <input type="text" name="tags" className={inputClass}
                                    placeholder="e.g. startup, product, javascript"
                                    value={formData.tags} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="px-6 sm:px-8 py-5 bg-gray-50 flex justify-end gap-3">
                        <button type="button" onClick={() => navigate('/recruiter')}
                            className="px-6 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={loading}
                            className="px-8 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2">
                            {loading ? (
                                <>
                                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Posting...
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                    Post Job
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateJob;