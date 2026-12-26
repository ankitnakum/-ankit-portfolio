import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, FolderGit2, Github, Search, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Project } from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';

const CARD_GRADIENTS = [
  'from-violet-600/30 via-blue-600/20 to-cyan-500/30',
  'from-blue-600/30 via-cyan-500/20 to-violet-600/30',
  'from-cyan-500/30 via-violet-600/20 to-blue-600/30',
  'from-fuchsia-600/25 via-violet-600/20 to-blue-500/30',
];

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [search, setSearch] = useState('');
  const [selectedTech, setSelectedTech] = useState('All');

  const allTechs = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => (p.technologies || []).forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q));
      const matchesTech = selectedTech === 'All' || (p.technologies || []).includes(selectedTech);
      return matchesSearch && matchesTech;
    });
  }, [projects, search, selectedTech]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
            <FolderGit2 className="h-3.5 w-3.5" />
            Projects
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Featured <span className="gradient-text">Work &amp; Builds</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Dynamic web applications built and deployed with clean component architecture and responsive layouts.
          </p>
        </ScrollReveal>

        {/* Search & Filter */}
        <ScrollReveal delay={0.08} className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects by name or tech..."
              className="input-field pl-10"
              aria-label="Search projects"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {allTechs.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  selectedTech === tech
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white shadow-md shadow-violet-500/25'
                    : 'border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:border-violet-500/40'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 glass-card rounded-2xl p-12 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              {projects.length === 0
                ? 'No projects published yet. Add projects from the admin dashboard.'
                : 'No projects matched your search or technology filter.'}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((project, idx) => (
              <motion.article
                key={project._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group glass-card glass-card-hover flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Screenshot or stylized preview */}
                <div className="relative h-52 overflow-hidden border-b border-slate-200/70 dark:border-white/10">
                  {project.screenshotUrl ? (
                    <img
                      src={project.screenshotUrl}
                      alt={project.title}
                      width={640}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${CARD_GRADIENTS[idx % CARD_GRADIENTS.length]} dark:bg-[#0B1020] p-6 text-center`}
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-600 dark:text-cyan-300/90">
                        {project.category || 'Web Application'}
                      </span>
                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                  )}

                  {project.featured && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#080B14]/80 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md border border-cyan-400/30">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-violet-600 dark:text-violet-300">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(project.technologies || []).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200/70 dark:border-white/10">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:shadow-lg hover:shadow-violet-500/25 transition-all"
                    >
                      Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-400/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-violet-400/50 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
