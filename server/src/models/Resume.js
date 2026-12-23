import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    fileName: { type: String, required: true, trim: true },
    originalName: { type: String, default: 'Ankit_Nakum_Resume.pdf', trim: true },
    fileUrl: { type: String, required: true, trim: true },
    mimeType: { type: String, default: 'application/pdf' },
    sizeBytes: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Resume = mongoose.model('Resume', resumeSchema);
