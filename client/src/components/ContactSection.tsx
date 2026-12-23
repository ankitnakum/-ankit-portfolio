import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Github, Linkedin, Mail, MapPin, MessageSquare, Phone, Send, Loader2 } from 'lucide-react';
import { api } from '../lib/api';
import { Profile, SocialLinkItem } from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function ContactSection({
  profile,
  socialLinks,
}: {
  profile: Profile;
  socialLinks: SocialLinkItem[];
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot field for spam protection
  });
  const [submitting, setSubmitting] = useState(false);

  const github = socialLinks.find((s) => s.platform.toLowerCase().includes('github'))?.url || 'https://github.com/';
  const linkedin = socialLinks.find((s) => s.platform.toLowerCase().includes('linkedin'))?.url || 'https://www.linkedin.com/in/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.name.trim().length < 2) {
      toast.error('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error('Please enter a valid email address.');
      return;
    }
    if (form.subject.trim().length < 2) {
      toast.error('Please enter a subject.');
      return;
    }
    if (form.message.trim().length < 10) {
      toast.error('Message must be at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post<{ message: string }>('/contact', form);
      toast.success(res.message || 'Message sent successfully!');
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-cyan-300">
            <MessageSquare className="h-3.5 w-3.5" />
            Contact Me
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Let&apos;s Build Something <span className="gradient-text">Together</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Have a project idea, internship, or developer role in mind? Send a message and I&apos;ll get back to you.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Contact Info */}
          <ScrollReveal className="lg:col-span-5 space-y-4">
            <div className="glass-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Get in Touch
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    I&apos;m open to discussing web development roles, freelance projects, and collaborations.
                  </p>
                </div>

                <div className="space-y-4">
                  {profile.email && (
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex items-center gap-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B14]/60 p-4 hover:border-violet-500/40 transition-colors"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500 dark:text-violet-300">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                        <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                          {profile.email}
                        </p>
                      </div>
                    </a>
                  )}

                  {profile.phone && (
                    <a
                      href={`tel:${profile.phone}`}
                      className="flex items-center gap-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B14]/60 p-4 hover:border-blue-500/40 transition-colors"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500 dark:text-cyan-300">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{profile.phone}</p>
                      </div>
                    </a>
                  )}

                  <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B14]/60 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {profile.location || 'Gujarat, India'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Connect Online
                </p>
                <div className="flex gap-3">
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary flex-1 py-2.5 text-xs"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary flex-1 py-2.5 text-xs"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="gradient-border">
              <form onSubmit={handleSubmit} className="gradient-border-inner p-6 sm:p-8 space-y-5" noValidate>
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="What is this regarding?"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    className="input-field resize-none"
                  />
                </div>

                <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto disabled:opacity-60">
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
