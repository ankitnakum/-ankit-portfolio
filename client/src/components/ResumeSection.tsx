import { Download, Eye, FileText, Printer } from 'lucide-react';
import {
  EducationItem,
  ExperienceItem,
  Profile,
  Project,
  ResumeItem,
  Skill,
} from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function ResumeSection({
  profile,
  resume,
  skills,
  education,
  experience,
  projects,
}: {
  profile: Profile;
  resume: ResumeItem | null;
  skills: Skill[];
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: Project[];
}) {
  return (
    <section id="resume" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
            <FileText className="h-3.5 w-3.5" />
            Resume
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Curriculum <span className="gradient-text">Vitae</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Preview my latest resume below or download a PDF copy directly.
          </p>

          <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-3">
            {resume?.fileUrl ? (
              <>
                <a
                  href={resume.fileUrl}
                  download={resume.originalName || 'Ankit_Nakum_Resume.pdf'}
                  className="btn-primary"
                >
                  <Download className="h-4 w-4" />
                  Download PDF Resume
                </a>
                <a
                  href={resume.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <Eye className="h-4 w-4" />
                  Open Full PDF
                </a>
              </>
            ) : (
              <button type="button" onClick={() => window.print()} className="btn-primary">
                <Printer className="h-4 w-4" />
                Save / Print Resume as PDF
              </button>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          {resume?.fileUrl ? (
            <div className="gradient-border overflow-hidden">
              <div className="gradient-border-inner p-2 sm:p-4">
                <div className="mb-3 flex items-center justify-between px-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="truncate font-medium">{resume.originalName}</span>
                  <span>{(resume.sizeBytes / 1024).toFixed(0)} KB · PDF</span>
                </div>
                <iframe
                  src={resume.fileUrl}
                  title="Resume PDF Preview"
                  className="h-[600px] w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white"
                />
              </div>
            </div>
          ) : (
            <div className="gradient-border print-only-resume">
              <div className="gradient-border-inner p-6 sm:p-10 text-left">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                      {profile.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold gradient-text">{profile.role}</p>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 sm:text-right space-y-0.5">
                    {profile.location && <p>{profile.location}</p>}
                    {profile.email && <p>{profile.email}</p>}
                    {profile.phone && <p>{profile.phone}</p>}
                  </div>
                </div>

                <div className="mt-6 grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-5 space-y-6">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-cyan-300">
                        Education
                      </h4>
                      <div className="mt-3 space-y-3">
                        {education.map((edu) => (
                          <div key={edu._id}>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              {edu.degree}
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                              {edu.institution} {edu.grade ? `· ${edu.grade}` : ''}
                            </p>
                            <p className="text-[11px] text-slate-500">{edu.duration}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-cyan-300">
                        Technical Skills
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {skills.map((skill) => (
                          <span
                            key={skill._id}
                            className="rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-6">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-cyan-300">
                        Summary
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {profile.aboutIntro}
                      </p>
                    </div>

                    {experience.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-cyan-300">
                          Experience
                        </h4>
                        <div className="mt-3 space-y-3">
                          {experience.map((exp) => (
                            <div key={exp._id}>
                              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                {exp.company} — {exp.position}
                              </p>
                              <p className="text-[11px] text-slate-500">{exp.duration}</p>
                              {exp.responsibilities?.[0] && (
                                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                                  {exp.responsibilities[0]}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-cyan-300">
                        Key Projects
                      </h4>
                      <div className="mt-3 space-y-2.5">
                        {projects.slice(0, 4).map((p) => (
                          <div key={p._id}>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{p.title}</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">{p.shortDescription}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
