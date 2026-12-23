import { Award, Briefcase, GraduationCap, MapPin, ShieldCheck, Trophy } from 'lucide-react';
import {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function EducationExperienceSection({
  education,
  experience,
  certifications,
  achievements,
}: {
  education: EducationItem[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}) {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
            <GraduationCap className="h-3.5 w-3.5" />
            Education &amp; Experience
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            My <span className="gradient-text">Journey</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Education Timeline */}
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500 dark:text-violet-300">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Education
              </h3>
            </div>

            <div className="relative border-l-2 border-violet-500/30 pl-6 space-y-6">
              {education.map((edu) => (
                <div key={edu._id} className="relative glass-card glass-card-hover rounded-2xl p-5 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 border-[#080B14] bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-600 dark:text-cyan-300">
                      {edu.duration}
                    </span>
                    {edu.grade && (
                      <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                        {edu.grade}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                    {edu.institution}
                  </p>
                  {edu.location && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {edu.location}
                    </p>
                  )}
                  {edu.description && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Experience Timeline */}
          <ScrollReveal delay={0.1}>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500 dark:text-cyan-300">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Work Experience
              </h3>
            </div>

            {experience.length === 0 ? (
              <div className="glass-card rounded-2xl p-8">
                <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Actively Seeking Developer Opportunities
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  I am a motivated BCA graduate focused on building real-world React.js, Node.js, and MongoDB applications and ready to contribute to a collaborative engineering team.
                </p>
              </div>
            ) : (
              <div className="relative border-l-2 border-blue-500/30 pl-6 space-y-6">
                {experience.map((exp) => (
                  <div key={exp._id} className="relative glass-card glass-card-hover rounded-2xl p-5 sm:p-6">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 border-[#080B14] bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]"
                    />
                    <span className="inline-block rounded-lg bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-600 dark:text-cyan-300">
                      {exp.duration}
                    </span>
                    <h4 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {exp.position}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                      {exp.company}
                    </p>
                    {exp.location && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </p>
                    )}
                    {exp.responsibilities?.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {exp.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.technologies?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Certifications & Achievements */}
            {(certifications.length > 0 || achievements.length > 0) && (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <div key={cert._id} className="glass-card glass-card-hover rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-violet-500 dark:text-violet-300">
                      <ShieldCheck className="h-4 w-4" />
                      <span className="text-[11px] font-semibold uppercase tracking-wider">Certification</span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h4>
                    {cert.issuer && (
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                    )}
                    {cert.description && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {cert.description}
                      </p>
                    )}
                  </div>
                ))}

                {achievements.map((ach) => (
                  <div key={ach._id} className="glass-card glass-card-hover rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-300">
                      {ach.title.toLowerCase().includes('workshop') ? (
                        <Award className="h-4 w-4" />
                      ) : (
                        <Trophy className="h-4 w-4" />
                      )}
                      <span className="text-[11px] font-semibold uppercase tracking-wider">Achievement</span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                      {ach.title}
                    </h4>
                    {ach.organization && (
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{ach.organization}</p>
                    )}
                    {ach.description && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {ach.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
