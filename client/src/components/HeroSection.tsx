import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, FolderGit2, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { Profile, ResumeItem, SocialLinkItem } from '../types/portfolio';

export function HeroSection({
  profile,
  resume,
  socialLinks,
}: {
  profile: Profile;
  resume: ResumeItem | null;
  socialLinks: SocialLinkItem[];
}) {
  const titles = profile.animatedTitles?.length
    ? profile.animatedTitles
    : [
      'Full Stack Web Developer',
      'React.js Developer',
      'Node.js Developer',
      'MongoDB Developer',
      'Creative Problem Solver',
    ];

  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIdx % titles.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setDisplayed(current.slice(0, displayed.length + 1));
          if (displayed.length + 1 === current.length) {
            setTimeout(() => setDeleting(true), 1500);
          }
        } else {
          setDisplayed(current.slice(0, displayed.length - 1));
          if (displayed.length - 1 === 0) {
            setDeleting(false);
            setTitleIdx((i) => (i + 1) % titles.length);
          }
        }
      },
      deleting ? 40 : 75
    );
    return () => clearTimeout(timeout);
  }, [displayed, deleting, titleIdx, titles]);

  const github = socialLinks.find((s) => s.platform.toLowerCase().includes('github'))?.url || 'https://github.com/';
  const linkedin = socialLinks.find((s) => s.platform.toLowerCase().includes('linkedin'))?.url || 'https://www.linkedin.com/in/';

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-700 dark:text-cyan-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              {profile.availabilityText || 'Open to Opportunities'}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="gradient-text block sm:inline">
                {profile.name || 'Ankit Nakum'}
              </span>
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200">
              <span className="font-mono text-violet-500 dark:text-cyan-400">&gt;</span>
              <span className="min-h-[1.8rem] sm:min-h-[2rem]">
                {displayed}
                <span className="ml-0.5 inline-block h-6 w-[2px] align-middle bg-cyan-400 animate-pulse" />
              </span>
            </div>

            <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.heroDescription}
            </p>

            <div className="mt-4 flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-500" />
              <span>{profile.location || 'Gujarat, India'}</span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <button type="button" onClick={() => scrollTo('#projects')} className="btn-primary">
                <FolderGit2 className="h-4 w-4" />
                Explore Projects
              </button>

              {resume?.fileUrl ? (
                <a
                  href={resume.fileUrl}
                  download={resume.originalName || 'Ankit_Nakum_Resume.pdf'}
                  className="btn-secondary"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : (
                <button type="button" onClick={() => scrollTo('#resume')} className="btn-secondary">
                  <Download className="h-4 w-4" />
                  Download Resume
                </button>
              )}

              <button type="button" onClick={() => scrollTo('#contact')} className="btn-secondary">
                <Mail className="h-4 w-4" />
                Contact Me
              </button>
            </div>

            {/* Socials */}
            <div className="mt-7 flex items-center justify-center lg:justify-start gap-3">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:border-violet-500/50 hover:text-violet-500 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-500 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email Ankit"
                  className="flex h-11 w-11 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-500 transition-all hover:-translate-y-0.5"
                >
                  <Mail className="h-5 w-5" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative animate-float-slow">
              {/* Rotating gradient ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE] opacity-35 blur-2xl"
              />
              <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96 rounded-full p-[3px] bg-gradient-to-tr from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE] shadow-2xl shadow-violet-500/25">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#10172A] p-2">
                  <img
                    src={
                      profile.profilePhotoUrl?.startsWith('/uploads')
                        ? `${import.meta.env.VITE_API_URL || ''}${profile.profilePhotoUrl}`
                        : profile.profilePhotoUrl || '/profile.jpg'
                    }
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/profile.jpg';
                    }}
                    alt={profile.name || 'Ankit Nakum'}
                    width={384}
                    height={384}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Floating subtle badges */}
              <div className="hidden sm:flex absolute -bottom-2 -left-4 items-center gap-2 rounded-2xl glass-card px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-white shadow-xl">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                Full Stack Dev
              </div>
              <div className="hidden sm:flex absolute top-6 -right-4 items-center gap-2 rounded-2xl glass-card px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-cyan-300 shadow-xl">
                React · Node · MongoDB
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-14 hidden sm:flex justify-center"
        >
          <button
            type="button"
            onClick={() => scrollTo('#about')}
            aria-label="Scroll to About section"
            className="flex flex-col items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-violet-500 dark:hover:text-cyan-300 transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            >
              <ArrowDown className="h-4 w-4" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
