import { Suspense, lazy, useEffect, useState } from 'react';
import { api } from '../lib/api';
import { PortfolioPayload } from '../types/portfolio';
import { LoadingScreen } from '../components/LoadingScreen';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';

const AboutSection = lazy(() =>
  import('../components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SkillsSection = lazy(() =>
  import('../components/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const ProjectsSection = lazy(() =>
  import('../components/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const EducationExperienceSection = lazy(() =>
  import('../components/EducationExperienceSection').then((m) => ({
    default: m.EducationExperienceSection,
  }))
);
const ResumeSection = lazy(() =>
  import('../components/ResumeSection').then((m) => ({ default: m.ResumeSection }))
);
const ContactSection = lazy(() =>
  import('../components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('../components/Footer').then((m) => ({ default: m.Footer }))
);
const BackToTop = lazy(() =>
  import('../components/BackToTop').then((m) => ({ default: m.BackToTop }))
);

export function HomePage() {
  const [data, setData] = useState<PortfolioPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api
      .get<PortfolioPayload>('/portfolio/all')
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load portfolio.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (error && !loading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <h1 className="font-display text-2xl font-bold text-white">Unable to load portfolio</h1>
        <p className="mt-2 text-sm text-slate-400">{error}</p>
        <button type="button" onClick={() => window.location.reload()} className="btn-primary mt-6">
          Retry
        </button>
      </main>
    );
  }

  return (
    <>
      <LoadingScreen visible={loading} />
      {data?.profile && (
        <>
          <Navbar name={data.profile.name} />
          <main>
            <HeroSection
              profile={data.profile}
              resume={data.resume}
              socialLinks={data.socialLinks}
            />
            <Suspense fallback={null}>
              <AboutSection profile={data.profile} />
              <SkillsSection skills={data.skills} />
              <ProjectsSection projects={data.projects} />
              <EducationExperienceSection
                education={data.education}
                experience={data.experience}
                certifications={data.certifications}
                achievements={data.achievements}
              />
              <ResumeSection
                profile={data.profile}
                resume={data.resume}
                skills={data.skills}
                education={data.education}
                experience={data.experience}
                projects={data.projects}
              />
              <ContactSection profile={data.profile} socialLinks={data.socialLinks} />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer profile={data.profile} socialLinks={data.socialLinks} />
            <BackToTop />
          </Suspense>
        </>
      )}
    </>
  );
}
