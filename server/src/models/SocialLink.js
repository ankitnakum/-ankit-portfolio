import mongoose from 'mongoose';

const socialLinkSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    iconKey: { type: String, default: 'link', trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const SocialLink = mongoose.model('SocialLink', socialLinkSchema);
