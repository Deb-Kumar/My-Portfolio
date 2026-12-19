import React, { useState, useCallback, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroExperience } from './components/IntroExperience';
import { PortfolioSite } from './components/Portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenisGsap } from './hooks/useLenisGsap';

const INTRO_SESSION_KEY = 'dk_portfolio_intro_seen';
const HERO_VIDEO_SESSION_KEY = 'dk_hero_video_completed';

function readSessionFlag(key: string): boolean {
  try {
    return typeof window !== 'undefined' && window.sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeSessionFlag(key: string): void {
  try {
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export const App: React.FC = () => {
  const [introRunId, setIntroRunId] = useState(0);
  const [introDone, setIntroDone] = useState<boolean>(() => readSessionFlag(INTRO_SESSION_KEY));
  const [heroActive, setHeroActive] = useState<boolean>(() => readSessionFlag(INTRO_SESSION_KEY));
  const [heroVideoCompleted, setHeroVideoCompleted] = useState<boolean>(() =>
    readSessionFlag(HERO_VIDEO_SESSION_KEY)
  );
  const reducedMotion = useReducedMotion();

  const heroScrollLocked = introDone && !heroVideoCompleted && !reducedMotion;

  useLenisGsap({ enabled: introDone && !heroScrollLocked, reducedMotion });

  // Lock page scrolling in Hero until visitor plays and completes the hero portrait video once
  useEffect(() => {
    if (heroScrollLocked) {
      document.body.classList.add('hero-scroll-locked');
    } else {
      document.body.classList.remove('hero-scroll-locked');
    }
    return () => {
      document.body.classList.remove('hero-scroll-locked');
    };
  }, [heroScrollLocked]);

  const handleRevealStart = useCallback(() => {
    setHeroActive(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    writeSessionFlag(INTRO_SESSION_KEY);
    setHeroActive(true);
    setIntroDone(true);
  }, []);

  const handleHeroVideoComplete = useCallback(() => {
    writeSessionFlag(HERO_VIDEO_SESSION_KEY);
    setHeroVideoCompleted(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setHeroActive(false);
    setIntroDone(false);
    setIntroRunId((prev) => prev + 1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div inert={!introDone || undefined}>
        <PortfolioSite
          heroActive={heroActive}
          heroScrollLocked={heroScrollLocked}
          onHeroVideoComplete={handleHeroVideoComplete}
          onReplayIntro={handleReplayIntro}
        />
      </div>

      {!introDone && (
        <IntroExperience
          key={introRunId}
          onRevealStart={handleRevealStart}
          onComplete={handleIntroComplete}
        />
      )}
    </MotionConfig>
  );
};

export default App;
