const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    salary: { type: String, default: 'Not disclosed' },
    type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'], required: true },
    workMode: { type: String, enum: ['Onsite', 'Remote', 'Hybrid'], default: 'Onsite' },
    experienceLevel: { type: String, enum: ['Fresher', 'Junior', 'Mid', 'Senior', 'Lead'], default: 'Mid' },

    // Company info (denormalized for fast display)
    company: { type: String, default: '' },
    companyLogo: { type: String, default: null }, // GridFS filename

    // Skills required for this job
    skills: [String],
    tags: [String],

    // Meta
    deadline: { type: Date, default: null },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    applicantCount: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'closed'], default: 'active' }
}, { timestamps: true });

// Text index for search
jobSchema.index({ title: 'text', description: 'text', skills: 'text', tags: 'text' });

module.exports = mongoose.model('Job', jobSchema);