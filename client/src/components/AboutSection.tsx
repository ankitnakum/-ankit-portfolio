import { Compass, GraduationCap, HeartHandshake, Target, User2, CheckCircle2 } from 'lucide-react';
import { Profile } from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function AboutSection({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-cyan-300">
            <User2 className="h-3.5 w-3.5" />
            About Me
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Driven by <span className="gradient-text">Clean Code &amp; Modern Web</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Main Introduction */}
          <ScrollReveal className="lg:col-span-7">
            <div className="gradient-border h-full">
              <div className="gradient-border-inner h-full p-7 sm:p-9">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Professional Introduction
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {profile.aboutIntro}
                </p>

                {profile.aboutEducationSummary && (
                  <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-[#080B14]/60 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-violet-500 dark:text-cyan-300">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Academic Background
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {profile.aboutEducationSummary}
                      </p>
                    </div>
                  </div>
                )}

                {profile.careerObjective && (
                  <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-[#080B14]/60 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-500 dark:text-cyan-300">
                      <Target className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Career Objective
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {profile.careerObjective}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Interests & Strengths */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <ScrollReveal delay={0.1}>
              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500 dark:text-violet-300">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Technical Interests
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {(profile.aboutInterests || []).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.18}>
              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Personal Strengths
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {(profile.strengths || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
