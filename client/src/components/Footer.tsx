import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Profile, SocialLinkItem } from '../types/portfolio';

export function Footer({
  profile,
  socialLinks,
}: {
  profile: Profile | null;
  socialLinks: SocialLinkItem[];
}) {
  const year = new Date().getFullYear();
  const github = socialLinks.find((s) => s.platform.toLowerCase().includes('github'))?.url || 'https://github.com/';
  const linkedin = socialLinks.find((s) => s.platform.toLowerCase().includes('linkedin'))?.url || 'https://www.linkedin.com/in/';
  const email = profile?.email || 'nakumankit999@gmail.com';

  return (
    <footer className="no-print border-t border-slate-200 dark:border-white/10 bg-white/60 dark:bg-[#080B14]/80 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <p className="font-display text-lg font-bold gradient-text">
              {profile?.name || 'Ankit Nakum'}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {profile?.role || 'Full Stack Web Developer'} · {profile?.location || 'Gujarat, India'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-violet-500/50 hover:text-violet-500 dark:hover:text-cyan-300 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-violet-500/50 hover:text-violet-500 dark:hover:text-cyan-300 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-violet-500/50 hover:text-violet-500 dark:hover:text-cyan-300 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 dark:border-white/5 pt-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <p className="flex items-center gap-1">
            © {year} {profile?.name || 'Ankit Nakum'}. Crafted with <Heart className="h-3.5 w-3.5 text-violet-400" /> in Gujarat, India.
          </p>
          <div className="flex items-center gap-4">
            <a href="#home" className="hover:text-violet-500 dark:hover:text-cyan-300 transition-colors">
              Home
            </a>
            <a href="#projects" className="hover:text-violet-500 dark:hover:text-cyan-300 transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-violet-500 dark:hover:text-cyan-300 transition-colors">
              Contact
            </a>
            <Link to="/admin" className="hover:text-violet-500 dark:hover:text-cyan-300 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
