import { Cpu, Layout, Server, Database } from 'lucide-react';
import { motion } from 'framer-motion';
import { Skill, SkillCategory } from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';
import { TechLogo } from './TechIcon';

const CATEGORIES: { key: SkillCategory; label: string; icon: typeof Layout; accent: string }[] = [
  {
    key: 'Frontend Development',
    label: 'Frontend Development',
    icon: Layout,
    accent: 'from-violet-500/20 to-blue-500/20 text-violet-500 dark:text-violet-300',
  },
  {
    key: 'Backend Development',
    label: 'Backend Development',
    icon: Server,
    accent: 'from-blue-500/20 to-cyan-500/20 text-blue-500 dark:text-cyan-300',
  },
  {
    key: 'Database',
    label: 'Database',
    icon: Database,
    accent: 'from-emerald-500/20 to-cyan-500/20 text-emerald-600 dark:text-emerald-300',
  },
];

export function SkillsSection({ skills }: { skills: Skill[] }) {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-300">
            <Cpu className="h-3.5 w-3.5" />
            Technical Skills
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Core <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Focused technologies used to build responsive interfaces, APIs, and dynamic web applications.
          </p>
        </ScrollReveal>

        <div className="mt-14 space-y-10">
          {CATEGORIES.map((cat, catIdx) => {
            const group = skills.filter((s) => s.category === cat.key);
            if (group.length === 0) return null;
            const Icon = cat.icon;

            return (
              <ScrollReveal key={cat.key} delay={catIdx * 0.08}>
                <div className="flex items-center gap-3 mb-5">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {cat.label}
                  </h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-slate-300 dark:from-white/15 to-transparent" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {group.map((skill) => (
                    <motion.div
                      key={skill._id}
                      whileHover={{ y: -6, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className="group glass-card rounded-2xl p-6 hover:border-violet-500/40 dark:hover:border-cyan-400/40 hover:shadow-xl hover:shadow-violet-500/10 transition-colors"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-[#080B14] border border-slate-200 dark:border-white/10 transition-transform duration-300 group-hover:scale-110">
                          <TechLogo iconKey={skill.iconKey || skill.name} className="h-7 w-7" />
                        </div>
                        <h4 className="font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-cyan-300 transition-colors">
                          {skill.name}
                        </h4>
                      </div>
                      {skill.description && (
                        <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {skill.description}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
