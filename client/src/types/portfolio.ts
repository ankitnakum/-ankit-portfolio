export interface Profile {
  _id?: string;
  name: string;
  role: string;
  animatedTitles: string[];
  heroDescription: string;
  aboutIntro: string;
  aboutEducationSummary: string;
  aboutInterests: string[];
  careerObjective: string;
  strengths: string[];
  location: string;
  email: string;
  phone: string;
  profilePhotoUrl: string;
  availabilityText: string;
}

export type SkillCategory = 'Frontend Development' | 'Backend Development' | 'Database';

export interface Skill {
  _id: string;
  name: string;
  category: SkillCategory;
  iconKey: string;
  description: string;
  order: number;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  screenshotUrl: string;
  technologies: string[];
  category: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  highlights: string[];
  order: number;
}

export interface EducationItem {
  _id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
  description: string;
  order: number;
}

export interface ExperienceItem {
  _id: string;
  company: string;
  position: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  order: number;
}

export interface CertificationItem {
  _id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  description: string;
  order: number;
}

export interface AchievementItem {
  _id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  order: number;
}

export interface ResumeItem {
  _id: string;
  fileName: string;
  originalName: string;
  fileUrl: string;
  mimeType: string;
  sizeBytes: number;
  isActive: boolean;
  createdAt?: string;
}

export interface SocialLinkItem {
  _id: string;
  platform: string;
  label: string;
  url: string;
  iconKey: string;
  order: number;
}

export interface ContactMessageItem {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface PortfolioPayload {
  profile: Profile | null;
  skills: Skill[];
  projects: Project[];
  education: EducationItem[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  resume: ResumeItem | null;
  socialLinks: SocialLinkItem[];
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: 'admin';
}

export interface AdminStats {
  totalProjects: number;
  totalSkills: number;
  totalMessages: number;
  unreadMessages: number;
  databaseMode: string;
  recentMessages: ContactMessageItem[];
}
