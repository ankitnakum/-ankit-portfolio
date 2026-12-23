import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    shortDescription: { type: String, required: true, trim: true },
    fullDescription: { type: String, default: '', trim: true },
    screenshotUrl: { type: String, default: '', trim: true },
    technologies: [{ type: String, trim: true }],
    category: { type: String, default: 'Web Application', trim: true, index: true },
    liveUrl: { type: String, default: '', trim: true },
    githubUrl: { type: String, default: '', trim: true },
    featured: { type: Boolean, default: false, index: true },
    highlights: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ title: 'text', shortDescription: 'text', technologies: 'text' });

export const Project = mongoose.model('Project', projectSchema);
