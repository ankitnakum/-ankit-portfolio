import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, Github, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../lib/api';
import { Project } from '../types/portfolio';
import { Navbar } from '../components/Navbar';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api
      .get<Project>(`/portfolio/projects/${slug}`)
      .then((res) => setProject(res))
      .catch(() => setError('Project not found'))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-500 dark:hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        {loading && (
          <div className="mt-20 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
          </div>
        )}

        {!loading && error && (
          <div className="mt-12 glass-card rounded-2xl p-10 text-center">
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{error}</h1>
            <Link to="/" className="btn-primary mt-6">
              Go Home
            </Link>
          </div>
        )}

        {!loading && project && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-8 space-y-8"
          >
            <div className="gradient-border overflow-hidden">
              <div className="gradient-border-inner overflow-hidden">
                {project.screenshotUrl ? (
                  <img
                    src={project.screenshotUrl}
                    alt={project.title}
                    width={1024}
                    height={576}
                    fetchPriority="high"
                    decoding="async"
                    className="h-72 sm:h-96 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-64 sm:h-72 flex-col items-center justify-center bg-gradient-to-br from-violet-600/30 via-blue-600/20 to-cyan-500/30 p-8 text-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                      {project.category}
                    </span>
                    <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-white">
                      {project.title}
                    </h1>
                  </div>
                )}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                        <Sparkles className="h-3 w-3" />
                        Featured
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary py-2.5 text-xs">
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary py-2.5 text-xs">
                      <Github className="h-4 w-4" />
                      Source Code
                    </a>
                  )}
                </div>
              </div>

              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {project.fullDescription || project.shortDescription}
              </p>

              {project.highlights?.length > 0 && (
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-cyan-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(project.technologies || []).map((t) => (
                    <span
                      key={t}
                      className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        )}
      </main>
    </div>
  );
}
