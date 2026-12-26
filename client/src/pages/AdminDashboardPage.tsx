import React, { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Award,
  Briefcase,
  Check,
  Database,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Plus,
  Trash2,
  Upload,
  User2,
  Cpu,
  Pencil,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  AchievementItem,
  AdminStats,
  CertificationItem,
  ContactMessageItem,
  EducationItem,
  ExperienceItem,
  PortfolioPayload,
  Profile,
  Project,
  ResumeItem,
  Skill,
  SkillCategory,
  SocialLinkItem,
} from '../types/portfolio';

type Tab =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'skills'
  | 'education'
  | 'experience'
  | 'credentials'
  | 'resume'
  | 'messages';

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile', icon: User2 },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'credentials', label: 'Certs & Awards', icon: Award },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'messages', label: 'Messages', icon: Mail },
];

export function AdminDashboardPage() {
  const { admin, loading: authLoading, logout } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [portfolio, setPortfolio] = useState<PortfolioPayload | null>(null);
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [busy, setBusy] = useState(false);

  const loadAll = useCallback(async () => {
    try {
      const [s, p, m] = await Promise.all([
        api.get<AdminStats>('/admin/stats'),
        api.get<PortfolioPayload>('/portfolio/all'),
        api.get<ContactMessageItem[]>('/admin/messages'),
      ]);
      setStats(s);
      setPortfolio(p);
      setMessages(m);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to load admin data');
    }
  }, []);

  useEffect(() => {
    if (admin) loadAll();
  }, [admin, loadAll]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
      </div>
    );
  }

  if (!admin) return <Navigate to="/admin/login" replace />;

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#080B14]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#080B14]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE] text-xs font-bold text-white">
              AN
            </div>
            <div>
              <h1 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                Admin Dashboard
              </h1>
              <p className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
                Signed in as {admin.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link to="/" className="btn-secondary px-3 py-2 text-xs">
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Site</span>
            </Link>
            <button type="button" onClick={handleLogout} className="btn-secondary px-3 py-2 text-xs text-red-500 hover:border-red-500/40">
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <nav className="glass-card rounded-2xl p-2 flex lg:flex-col gap-1 overflow-x-auto">
              {TABS.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                const unread = item.id === 'messages' ? stats?.unreadMessages || 0 : 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${active
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white shadow-md shadow-violet-500/20'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/5'
                      }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {unread > 0 && (
                      <span className="rounded-full bg-cyan-400 px-2 py-0.5 text-[10px] font-bold text-[#080B14]">
                        {unread}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9">
            {tab === 'overview' && <OverviewPanel stats={stats} onGoMessages={() => setTab('messages')} />}
            {tab === 'profile' && portfolio?.profile && (
              <ProfilePanel
                profile={portfolio.profile}
                socialLinks={portfolio.socialLinks}
                busy={busy}
                setBusy={setBusy}
                onSaved={loadAll}
              />
            )}
            {tab === 'projects' && (
              <ProjectsPanel projects={portfolio?.projects || []} onSaved={loadAll} />
            )}
            {tab === 'skills' && (
              <SkillsPanel skills={portfolio?.skills || []} onSaved={loadAll} />
            )}
            {tab === 'education' && (
              <EducationPanel items={portfolio?.education || []} onSaved={loadAll} />
            )}
            {tab === 'experience' && (
              <ExperiencePanel items={portfolio?.experience || []} onSaved={loadAll} />
            )}
            {tab === 'credentials' && (
              <CredentialsPanel
                certifications={portfolio?.certifications || []}
                achievements={portfolio?.achievements || []}
                onSaved={loadAll}
              />
            )}
            {tab === 'resume' && (
              <ResumePanel resume={portfolio?.resume || null} onSaved={loadAll} />
            )}
            {tab === 'messages' && (
              <MessagesPanel messages={messages} onSaved={loadAll} />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

/* ==================== OVERVIEW ==================== */
function OverviewPanel({ stats, onGoMessages }: { stats: AdminStats | null; onGoMessages: () => void }) {
  if (!stats) return <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">Loading stats...</div>;

  const cards = [
    { label: 'Total Projects', value: stats.totalProjects, icon: FolderGit2, color: 'text-violet-400' },
    { label: 'Total Skills', value: stats.totalSkills, icon: Cpu, color: 'text-blue-400' },
    { label: 'Total Messages', value: stats.totalMessages, icon: Mail, color: 'text-cyan-400' },
    { label: 'Data Store', value: stats.databaseMode, icon: Database, color: 'text-emerald-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{c.label}</span>
                <Icon className={`h-4 w-4 ${c.color}`} />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white truncate">
                {c.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Recent Messages
          </h2>
          <button type="button" onClick={onGoMessages} className="text-xs font-semibold text-violet-500 dark:text-cyan-300 hover:underline">
            View all
          </button>
        </div>

        {stats.recentMessages.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">No contact messages yet.</p>
        ) : (
          <div className="space-y-3">
            {stats.recentMessages.map((msg) => (
              <div key={msg._id} className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B14]/60 p-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{msg.name}</p>
                    {!msg.isRead && (
                      <span className="rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-violet-500 dark:text-violet-300">{msg.subject}</p>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">{msg.message}</p>
                </div>
                <span className="shrink-0 text-[11px] text-slate-400">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== PROFILE & PHOTO & SOCIALS ==================== */
function ProfilePanel({
  profile,
  socialLinks,
  busy,
  setBusy,
  onSaved,
}: {
  profile: Profile;
  socialLinks: SocialLinkItem[];
  busy: boolean;
  setBusy: (v: boolean) => void;
  onSaved: () => Promise<void>;
}) {
  const [form, setForm] = useState<Profile>(profile);
  const [links, setLinks] = useState<SocialLinkItem[]>(socialLinks);

  useEffect(() => {
    setForm(profile);
    setLinks(socialLinks);
  }, [profile, socialLinks]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const uploaded = await api.upload<{ url: string }>('/admin/upload/image', fd);
      setForm((prev) => ({ ...prev, profilePhotoUrl: uploaded.url }));
      await api.put('/admin/profile', { profilePhotoUrl: uploaded.url });
      toast.success('Profile photo updated!');
      await onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setBusy(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.put('/admin/profile', form);
      for (const link of links) {
        if (link._id) {
          await api.put(`/admin/social-links/${link._id}`, {
            platform: link.platform,
            label: link.label,
            url: link.url,
          });
        }
      }
      toast.success('Profile & social links saved!');
      await onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="glass-card rounded-2xl p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-slate-200 dark:border-white/10 pb-6">
        <img
          src={
            form.profilePhotoUrl?.startsWith('/uploads')
              ? `${import.meta.env.VITE_API_URL || ''}${form.profilePhotoUrl}`
              : form.profilePhotoUrl || '/profile.jpg'
          }
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement;
            if (!img.src.endsWith('/profile.jpg')) {
              img.src = '/profile.jpg';
            }
          }}
          alt="Profile"
          width={96}
          height={96}
          decoding="async"
          className="h-24 w-24 rounded-full object-cover object-top border-2 border-violet-500"
        />
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Profile Photo</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">JPG, PNG, or WebP up to 5MB.</p>
          <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-violet-500/15 px-4 py-2 text-xs font-semibold text-violet-600 dark:text-cyan-300 hover:bg-violet-500/25 transition-colors">
            <Upload className="h-3.5 w-3.5" />
            Upload New Photo
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold mb-1.5">Full Name</label>
          <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Professional Role</label>
          <input className="input-field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Email</label>
          <input className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Phone</label>
          <input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Location</label>
          <input className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Availability Badge</label>
          <input className="input-field" value={form.availabilityText} onChange={(e) => setForm({ ...form, availabilityText: e.target.value })} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1.5">Hero Description</label>
        <textarea rows={2} className="input-field" value={form.heroDescription} onChange={(e) => setForm({ ...form, heroDescription: e.target.value })} />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1.5">About Me Introduction</label>
        <textarea rows={4} className="input-field" value={form.aboutIntro} onChange={(e) => setForm({ ...form, aboutIntro: e.target.value })} />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1.5">Career Objective</label>
        <textarea rows={2} className="input-field" value={form.careerObjective} onChange={(e) => setForm({ ...form, careerObjective: e.target.value })} />
      </div>

      <div className="border-t border-slate-200 dark:border-white/10 pt-5">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">Social Media Links</h3>
        <div className="space-y-3">
          {links.map((l, idx) => (
            <div key={l._id} className="grid gap-2 sm:grid-cols-3">
              <input
                className="input-field"
                value={l.platform}
                onChange={(e) => {
                  const next = [...links];
                  next[idx] = { ...l, platform: e.target.value };
                  setLinks(next);
                }}
              />
              <input
                className="input-field sm:col-span-2"
                value={l.url}
                onChange={(e) => {
                  const next = [...links];
                  next[idx] = { ...l, url: e.target.value };
                  setLinks(next);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
        Save Profile Changes
      </button>
    </form>
  );
}

/* ==================== PROJECTS ==================== */
function ProjectsPanel({ projects, onSaved }: { projects: Project[]; onSaved: () => Promise<void> }) {
  const empty = {
    title: '',
    shortDescription: '',
    fullDescription: '',
    screenshotUrl: '',
    technologies: 'HTML5, CSS3, JavaScript, React.js',
    category: 'Frontend Web App',
    liveUrl: '',
    githubUrl: '',
    featured: false,
    highlights: '',
  };
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(empty);
  const [showForm, setShowForm] = useState(false);

  const startEdit = (p: Project) => {
    setEditingId(p._id);
    setForm({
      title: p.title,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      screenshotUrl: p.screenshotUrl || '',
      technologies: (p.technologies || []).join(', '),
      category: p.category,
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl,
      featured: Boolean(p.featured),
      highlights: (p.highlights || []).join('\n'),
    });
    setShowForm(true);
  };

  const handleUploadScreenshot = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await api.upload<{ url: string }>('/admin/upload/image', fd);
      setForm((prev) => ({ ...prev, screenshotUrl: res.url }));
      toast.success('Screenshot uploaded');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: form.title.trim(),
      shortDescription: form.shortDescription.trim(),
      fullDescription: form.fullDescription.trim(),
      screenshotUrl: form.screenshotUrl.trim(),
      technologies: form.technologies.split(',').map((s) => s.trim()).filter(Boolean),
      category: form.category.trim(),
      liveUrl: form.liveUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      featured: form.featured,
      highlights: form.highlights.split('\n').map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editingId) {
        await api.put(`/admin/projects/${editingId}`, payload);
        toast.success('Project updated');
      } else {
        await api.post('/admin/projects', payload);
        toast.success('Project added');
      }
      setShowForm(false);
      setEditingId(null);
      setForm(empty);
      await onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await api.del(`/admin/projects/${id}`);
      toast.success('Project deleted');
      await onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Manage Projects</h2>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(empty);
            setShowForm((v) => !v);
          }}
          className="btn-primary py-2 px-4 text-xs"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? 'Cancel' : 'Add Project'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="input-field" required placeholder="Project Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <input className="input-field" placeholder="Category (e.g. Full Stack Web App)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <input className="input-field" placeholder="Live Demo URL" value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} />
            <input className="input-field" placeholder="GitHub Repo URL" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
          </div>
          <input className="input-field" placeholder="Technologies (comma separated)" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} />
          <textarea className="input-field" required rows={2} placeholder="Short description" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
          <textarea className="input-field" rows={3} placeholder="Full description" value={form.fullDescription} onChange={(e) => setForm({ ...form, fullDescription: e.target.value })} />
          <textarea className="input-field" rows={2} placeholder="Key highlights (one per line)" value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })} />
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-3.5 py-2 text-xs font-semibold">
              <Upload className="h-3.5 w-3.5" />
              Upload Screenshot
              <input type="file" accept="image/*" onChange={handleUploadScreenshot} className="hidden" />
            </label>
            {form.screenshotUrl && <span className="text-xs text-emerald-400">Image attached</span>}
            <label className="inline-flex items-center gap-2 text-xs font-semibold">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
              Featured Project
            </label>
          </div>
          <button type="submit" className="btn-primary py-2.5 text-xs">
            <Check className="h-4 w-4" />
            {editingId ? 'Update Project' : 'Create Project'}
          </button>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <div key={p._id} className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
              <p className="text-xs text-violet-500 dark:text-cyan-300">{p.category}</p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{p.shortDescription}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => startEdit(p)} className="btn-secondary py-1.5 px-3 text-xs">
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              <button type="button" onClick={() => handleDelete(p._id)} className="btn-secondary py-1.5 px-3 text-xs text-red-500 hover:border-red-500/40">
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== SKILLS ==================== */
function SkillsPanel({ skills, onSaved }: { skills: Skill[]; onSaved: () => Promise<void> }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Frontend Development');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: name.trim(),
      category,
      description: description.trim(),
      iconKey: name.trim().toLowerCase(),
    };
    try {
      if (editingId) {
        await api.put(`/admin/skills/${editingId}`, payload);
        toast.success('Skill updated');
      } else {
        await api.post('/admin/skills', payload);
        toast.success('Skill added');
      }
      setName('');
      setDescription('');
      setEditingId(null);
      await onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this skill?')) return;
    await api.del(`/admin/skills/${id}`);
    toast.success('Skill deleted');
    await onSaved();
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {editingId ? 'Edit Skill' : 'Add Skill'}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input className="input-field" required placeholder="Skill name (e.g. React.js)" value={name} onChange={(e) => setName(e.target.value)} />
          <select className="input-field" value={category} onChange={(e) => setCategory(e.target.value as SkillCategory)}>
            <option value="Frontend Development">Frontend Development</option>
            <option value="Backend Development">Backend Development</option>
            <option value="Database">Database</option>
          </select>
        </div>
        <input className="input-field" placeholder="Short description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <div className="flex gap-2">
          <button type="submit" className="btn-primary py-2 text-xs">
            <Plus className="h-4 w-4" />
            {editingId ? 'Update' : 'Add Skill'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setName(''); setDescription(''); }} className="btn-secondary py-2 text-xs">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s._id} className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-sm text-slate-900 dark:text-white">{s.name}</p>
              <p className="text-xs text-violet-500 dark:text-cyan-300">{s.category}</p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setEditingId(s._id);
                  setName(s.name);
                  setCategory(s.category);
                  setDescription(s.description || '');
                }}
                className="rounded-lg border border-slate-300 dark:border-white/10 p-2 hover:border-violet-500/40"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(s._id)}
                className="rounded-lg border border-slate-300 dark:border-white/10 p-2 text-red-500 hover:border-red-500/40"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== EDUCATION ==================== */
function EducationPanel({ items, onSaved }: { items: EducationItem[]; onSaved: () => Promise<void> }) {
  const [form, setForm] = useState({ degree: '', institution: '', location: '', duration: '', grade: '', description: '' });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/admin/education', form);
    setForm({ degree: '', institution: '', location: '', duration: '', grade: '', description: '' });
    toast.success('Education added');
    await onSaved();
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="glass-card rounded-2xl p-6 space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Add Education</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <input className="input-field" required placeholder="Degree" value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} />
          <input className="input-field" required placeholder="Institution" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} />
          <input className="input-field" required placeholder="Duration" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          <input className="input-field" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <input className="input-field" placeholder="Grade / CGPA" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} />
        </div>
        <textarea className="input-field" rows={2} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button type="submit" className="btn-primary py-2 text-xs"><Plus className="h-4 w-4" /> Add Education</button>
      </form>

      <div className="space-y-3">
        {items.map((edu) => (
          <div key={edu._id} className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-sm text-slate-900 dark:text-white">{edu.degree}</p>
              <p className="text-xs text-slate-500">{edu.institution} · {edu.duration}</p>
            </div>
            <button
              type="button"
              onClick={async () => { await api.del(`/admin/education/${edu._id}`); toast.success('Deleted'); await onSaved(); }}
              className="rounded-lg border border-slate-300 dark:border-white/10 p-2 text-red-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== EXPERIENCE ==================== */
function ExperiencePanel({ items, onSaved }: { items: ExperienceItem[]; onSaved: () => Promise<void> }) {
  const [form, setForm] = useState({ company: '', position: '', duration: '', location: '', responsibilities: '', technologies: '' });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/admin/experience', {
      company: form.company,
      position: form.position,
      duration: form.duration,
      location: form.location,
      responsibilities: form.responsibilities.split('\n').map((s) => s.trim()).filter(Boolean),
      technologies: form.technologies.split(',').map((s) => s.trim()).filter(Boolean),
    });
    setForm({ company: '', position: '', duration: '', location: '', responsibilities: '', technologies: '' });
    toast.success('Experience added');
    await onSaved();
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="glass-card rounded-2xl p-6 space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Add Experience</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <input className="input-field" required placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <input className="input-field" required placeholder="Position" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
          <input className="input-field" required placeholder="Duration" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          <input className="input-field" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        </div>
        <textarea className="input-field" rows={2} placeholder="Responsibilities (one per line)" value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })} />
        <input className="input-field" placeholder="Technologies used (comma separated)" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} />
        <button type="submit" className="btn-primary py-2 text-xs"><Plus className="h-4 w-4" /> Add Experience</button>
      </form>

      <div className="space-y-3">
        {items.map((exp) => (
          <div key={exp._id} className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-sm text-slate-900 dark:text-white">{exp.position}</p>
              <p className="text-xs text-slate-500">{exp.company} · {exp.duration}</p>
            </div>
            <button
              type="button"
              onClick={async () => { await api.del(`/admin/experience/${exp._id}`); toast.success('Deleted'); await onSaved(); }}
              className="rounded-lg border border-slate-300 dark:border-white/10 p-2 text-red-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== CERTIFICATIONS & ACHIEVEMENTS ==================== */
function CredentialsPanel({
  certifications,
  achievements,
  onSaved,
}: {
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  onSaved: () => Promise<void>;
}) {
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [achTitle, setAchTitle] = useState('');
  const [achOrg, setAchOrg] = useState('');

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Certifications</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await api.post('/admin/certifications', { title: certTitle, issuer: certIssuer });
            setCertTitle('');
            setCertIssuer('');
            toast.success('Certification added');
            await onSaved();
          }}
          className="space-y-2.5"
        >
          <input className="input-field" required placeholder="Certification title" value={certTitle} onChange={(e) => setCertTitle(e.target.value)} />
          <input className="input-field" placeholder="Issuer" value={certIssuer} onChange={(e) => setCertIssuer(e.target.value)} />
          <button type="submit" className="btn-primary py-2 text-xs"><Plus className="h-4 w-4" /> Add</button>
        </form>
        <div className="space-y-2">
          {certifications.map((c) => (
            <div key={c._id} className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-white/10 p-3">
              <div>
                <p className="text-sm font-semibold">{c.title}</p>
                <p className="text-xs text-slate-500">{c.issuer}</p>
              </div>
              <button type="button" onClick={async () => { await api.del(`/admin/certifications/${c._id}`); await onSaved(); }} className="text-red-500 p-1">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Achievements</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await api.post('/admin/achievements', { title: achTitle, organization: achOrg });
            setAchTitle('');
            setAchOrg('');
            toast.success('Achievement added');
            await onSaved();
          }}
          className="space-y-2.5"
        >
          <input className="input-field" required placeholder="Achievement title" value={achTitle} onChange={(e) => setAchTitle(e.target.value)} />
          <input className="input-field" placeholder="Organization" value={achOrg} onChange={(e) => setAchOrg(e.target.value)} />
          <button type="submit" className="btn-primary py-2 text-xs"><Plus className="h-4 w-4" /> Add</button>
        </form>
        <div className="space-y-2">
          {achievements.map((a) => (
            <div key={a._id} className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-white/10 p-3">
              <div>
                <p className="text-sm font-semibold">{a.title}</p>
                <p className="text-xs text-slate-500">{a.organization}</p>
              </div>
              <button type="button" onClick={async () => { await api.del(`/admin/achievements/${a._id}`); await onSaved(); }} className="text-red-500 p-1">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== RESUME ==================== */
function ResumePanel({ resume, onSaved }: { resume: ResumeItem | null; onSaved: () => Promise<void> }) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      await api.upload('/admin/resume/upload', fd);
      toast.success('Resume PDF uploaded!');
      await onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Manage Resume (PDF)</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Upload or replace your latest PDF resume. It will immediately appear in the Resume preview and Download button across your site.
      </p>

      <label className="inline-flex cursor-pointer items-center gap-2 btn-primary py-2.5 px-5 text-xs">
        {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        {resume ? 'Replace Resume PDF' : 'Upload Resume PDF'}
        <input type="file" accept="application/pdf" onChange={handleUpload} className="hidden" />
      </label>

      {resume && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B14]/60 p-4">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-cyan-400" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{resume.originalName}</p>
              <p className="text-xs text-slate-500">{(resume.sizeBytes / 1024).toFixed(0)} KB · Active PDF</p>
            </div>
          </div>
          <div className="flex gap-2">
            <a href={resume.fileUrl} target="_blank" rel="noreferrer" className="btn-secondary py-1.5 px-3 text-xs">
              Preview
            </a>
            <button
              type="button"
              onClick={async () => {
                if (!window.confirm('Remove this resume PDF?')) return;
                await api.del(`/admin/resume/${resume._id}`);
                toast.success('Resume removed');
                await onSaved();
              }}
              className="btn-secondary py-1.5 px-3 text-xs text-red-500"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== MESSAGES ==================== */
function MessagesPanel({ messages, onSaved }: { messages: ContactMessageItem[]; onSaved: () => Promise<void> }) {
  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        Contact Messages ({messages.length})
      </h2>

      {messages.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500">
          No messages received yet.
        </div>
      ) : (
        messages.map((msg) => (
          <div key={msg._id} className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-display text-base font-bold text-slate-900 dark:text-white">{msg.name}</p>
                  {!msg.isRead && (
                    <span className="rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                      Unread
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {msg.email} · {new Date(msg.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await api.patch(`/admin/messages/${msg._id}/read`, { isRead: !msg.isRead });
                    toast.success(msg.isRead ? 'Marked unread' : 'Marked as read');
                    await onSaved();
                  }}
                  className="btn-secondary py-1.5 px-3 text-xs"
                >
                  <Check className="h-3.5 w-3.5" />
                  {msg.isRead ? 'Mark Unread' : 'Mark Read'}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!window.confirm('Delete this message?')) return;
                    await api.del(`/admin/messages/${msg._id}`);
                    toast.success('Message deleted');
                    await onSaved();
                  }}
                  className="btn-secondary py-1.5 px-3 text-xs text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-violet-500 dark:text-violet-300">{msg.subject}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
                {msg.message}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
