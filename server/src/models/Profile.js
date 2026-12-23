import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    animatedTitles: [{ type: String, trim: true }],
    heroDescription: { type: String, required: true, trim: true },
    aboutIntro: { type: String, required: true, trim: true },
    aboutEducationSummary: { type: String, default: '', trim: true },
    aboutInterests: [{ type: String, trim: true }],
    careerObjective: { type: String, default: '', trim: true },
    strengths: [{ type: String, trim: true }],
    location: { type: String, default: 'Gujarat, India', trim: true },
    email: { type: String, default: '', trim: true },
    phone: { type: String, default: '', trim: true },
    profilePhotoUrl: { type: String, default: '/profile.jpg', trim: true },
    availabilityText: { type: String, default: 'Open to Opportunities', trim: true },
  },
  { timestamps: true }
);

export const Profile = mongoose.model('Profile', profileSchema);
