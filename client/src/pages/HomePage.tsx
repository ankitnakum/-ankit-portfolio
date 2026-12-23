import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { PortfolioPayload } from '../types/portfolio';
import { LoadingScreen } from '../components/LoadingScreen';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { EducationExperienceSection } from '../components/EducationExperienceSection';
import { ResumeSection } from '../components/ResumeSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { BackToTop } from '../components/BackToTop';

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
        if (active) setTimeout(() => setLoading(false), 300);
      });
    return () => {
      active = false;
    };
  }, []);

  if (error && !loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <h1 className="font-display text-2xl font-bold text-white">Unable to load portfolio</h1>
        <p className="mt-2 text-sm text-slate-400">{error}</p>
        <button type="button" onClick={() => window.location.reload()} className="btn-primary mt-6">
          Retry
        </button>
      </div>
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
          </main>
          <Footer profile={data.profile} socialLinks={data.socialLinks} />
          <BackToTop />
        </>
      )}
    </>
  );
}
