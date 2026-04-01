import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const EditJob = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '', description: '', location: '', salary: '',
        type: 'Full-time', workMode: 'Onsite', experienceLevel: 'Mid',
        status: 'active', skills: '', tags: '', deadline: ''
    });
    const [fetchLoading, setFetchLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await api.get(`/jobs/${id}`);
                const j = res.data;
                setFormData({
                    title: j.title || '',
                    description: j.description || '',
                    location: j.location || '',
                    salary: j.salary || '',
                    type: j.type || 'Full-time',
                    workMode: j.workMode || 'Onsite',
                    experienceLevel: j.experienceLevel || 'Mid',
                    status: j.status || 'active',
                    skills: j.skills?.join(', ') || '',
                    tags: j.tags?.join(', ') || '',
                    deadline: j.deadline ? new Date(j.deadline).toISOString().split('T')[0] : ''
                });
            } catch {
                setError('Failed to load job details');
            } finally {
                setFetchLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.put(`/jobs/${id}`, {
                ...formData,
                skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
                tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
                deadline: formData.deadline || null
            });
            toast.success('Job updated successfully!');
            navigate('/recruiter');
        } catch (err) {
            const msg = err.response?.data?.msg || 'Failed to update job.';
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const inputClass = "block w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm text-gray-900";
    const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";

    if (fetchLoading) {
        return (
            <div className="max-w-3xl mx-auto py-8 px-4 animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-48 mb-8" />
                <div className="bg-white rounded-2xl border border-gray-100 p-8 space-y-5">
                    {[1,2,3,4,5].map(n => <div key={n} className="h-12 bg-gray-200 rounded-xl" />)}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6">
            <div className="mb-8">
                <button onClick={() => navigate('/recruiter')} className="group inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors mb-4">
                    <svg className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Dashboard
                </button>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Edit Job</h1>
                <p className="text-gray-500 text-sm mt-1">Update the details for this job listing.</p>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 sm:p-8 border-b border-gray-100">
                        <h2 className="text-base font-bold text-gray-900 mb-5">Basic Information</h2>
                        <div className="space-y-5">
                            <div>
                                <label className={labelClass}>Job Title <span className="text-red-500">*</span></label>
                                <input type="text" name="title" className={inputClass} value={formData.title} onChange={handleChange} required />
                            </div>
                            <div>
                                <label className={labelClass}>Job Description <span className="text-red-500">*</span></label>
                                <textarea name="description" rows="6" className={`${inputClass} resize-y`} value={formData.description} onChange={handleChange} required />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className={labelClass}>Location <span className="text-red-500">*</span></label>
                                    <input type="text" name="location" className={inputClass} value={formData.location} onChange={handleChange} required />
                                </div>
                                <div>
                                    <label className={labelClass}>Salary Range</label>
                                    <input type="text" name="salary" className={inputClass} value={formData.salary} onChange={handleChange} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 sm:p-8 border-b border-gray-100">
                        <h2 className="text-base font-bold text-gray-900 mb-5">Job Details</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            <div>
                                <label className={labelClass}>Job Type</label>
                                <select name="type" className={inputClass} value={formData.type} onChange={handleChange}>
                                    {['Full-time','Part-time','Contract','Internship','Freelance'].map(t => <option key={t}>{t}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Work Mode</label>
                                <select name="workMode" className={inputClass} value={formData.workMode} onChange={handleChange}>
                                    {['Onsite','Remote','Hybrid'].map(m => <option key={m}>{m}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Experience</label>
                                <select name="experienceLevel" className={inputClass} value={formData.experienceLevel} onChange={handleChange}>
                                    {['Fresher','Junior','Mid','Senior','Lead'].map(e => <option key={e}>{e}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Status</label>
                                <select name="status" className={inputClass} value={formData.status} onChange={handleChange}>
                                    <option value="active">Active</option>
                                    <option value="closed">Closed</option>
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

                    <div className="p-6 sm:p-8 border-b border-gray-100">
                        <h2 className="text-base font-bold text-gray-900 mb-5">Skills &amp; Tags</h2>
                        <div className="space-y-5">
                            <div>
                                <label className={labelClass}>Required Skills (comma separated)</label>
                                <input type="text" name="skills" className={inputClass} placeholder="React, Node.js, MongoDB..." value={formData.skills} onChange={handleChange} />
                            </div>
                            <div>
                                <label className={labelClass}>Tags (comma separated)</label>
                                <input type="text" name="tags" className={inputClass} placeholder="startup, product, javascript..." value={formData.tags} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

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
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Save Changes
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default EditJob;