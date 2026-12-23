import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    location: { type: String, default: '', trim: true },
    responsibilities: [{ type: String, trim: true }],
    technologies: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Experience = mongoose.model('Experience', experienceSchema);
