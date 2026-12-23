import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    location: { type: String, default: '', trim: true },
    duration: { type: String, required: true, trim: true },
    grade: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Education = mongoose.model('Education', educationSchema);
