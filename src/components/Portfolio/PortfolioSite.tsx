import React from 'react';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { SkillsSection } from './SkillsSection';
import { ExpertiseSection } from './ExpertiseSection';
import { ProjectsSection } from './ProjectsSection';
import { EducationSection } from './EducationSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

interface PortfolioSiteProps {
  heroActive: boolean;
  heroScrollLocked: boolean;
  onHeroVideoComplete: () => void;
  onReplayIntro: () => void;
}

export const PortfolioSite: React.FC<PortfolioSiteProps> = ({
  heroActive,
  heroScrollLocked,
  onHeroVideoComplete,
  onReplayIntro
}) => {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[#f3f5f4] text-[#0A0A0A] transition-colors duration-300 dark:bg-[#04060a] dark:text-white">
      <Navbar scrollLocked={!heroActive || heroScrollLocked} onReplayIntro={onReplayIntro} />
      <main id="main-content">
        <HeroSection
          active={heroActive}
          scrollLocked={heroScrollLocked}
          onVideoComplete={onHeroVideoComplete}
        />
        <AboutSection />
        <EducationSection />
        <ExpertiseSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default PortfolioSite;
