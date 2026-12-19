import React, { Suspense, lazy, useState, useEffect, useRef, useCallback } from 'react';
import type { IntroStage, IntroConfig } from './types';
import { INTRO_CONFIG } from './config';
import { WelcomeStage } from './WelcomeStage';
import { TerminalStage } from './TerminalStage';
import { RevealStage } from './RevealStage';
import revealAvatar from '../../assets/reveal-avatar.jpg';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './IntroExperience.css';

const NeuralBackdrop = lazy(() => import('./NeuralBackdrop'));

interface IntroExperienceProps {
  config?: IntroConfig;
  onRevealStart?: () => void;
  onComplete?: () => void;
}

export const IntroExperience: React.FC<IntroExperienceProps> = ({
  config = INTRO_CONFIG,
  onRevealStart,
  onComplete
}) => {
  const [stage, setStage] = useState<IntroStage>('welcome');
  const stageRef = useRef<IntroStage>('welcome');
  const transitionTimerRef = useRef<number | null>(null);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
  }, [onRevealStart]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const clearTransitionTimer = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  const finishIntro = useCallback(() => {
    clearTransitionTimer();
    setStage('complete');
    onCompleteRef.current?.();
  }, [clearTransitionTimer]);

  // Preload Stage 3 portrait during Stage 1 so RevealStage appears with zero image pop-in
  useEffect(() => {
    const img = new Image();
    img.src = revealAvatar;
  }, []);

  // Clear pending stage timer only when IntroExperience unmounts
  useEffect(() => {
    return () => {
      clearTransitionTimer();
    };
  }, [clearTransitionTimer]);

  // Lock page scrolling during active intro playback
  useEffect(() => {
    if (stage !== 'complete') {
      document.body.classList.add('intro-locked');
    } else {
      document.body.classList.remove('intro-locked');
    }
    return () => {
      document.body.classList.remove('intro-locked');
    };
  }, [stage]);

  // Support Escape key to skip intro cleanly without cancelling stage transition timers
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && stageRef.current !== 'complete') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [finishIntro]);

  const handleWelcomeComplete = useCallback(() => {
    clearTransitionTimer();
    if (reducedMotion) {
      setStage('terminal');
      return;
    }
    setStage('welcomeTransition');
    transitionTimerRef.current = window.setTimeout(() => {
      transitionTimerRef.current = null;
      setStage('terminal');
    }, config.welcomeTransitionDuration);
  }, [clearTransitionTimer, config.welcomeTransitionDuration, reducedMotion]);

  const handleTerminalComplete = useCallback(() => {
    clearTransitionTimer();
    if (reducedMotion) {
      setStage('reveal');
      return;
    }
    setStage('terminalExit');
    transitionTimerRef.current = window.setTimeout(() => {
      transitionTimerRef.current = null;
      setStage('reveal');
    }, config.terminalExitDuration);
  }, [clearTransitionTimer, config.terminalExitDuration, reducedMotion]);

  const handleRevealComplete = useCallback(() => {
    clearTransitionTimer();
    onRevealStartRef.current?.();
    if (reducedMotion) {
      finishIntro();
      return;
    }
    setStage('revealExit');
    transitionTimerRef.current = window.setTimeout(() => {
      transitionTimerRef.current = null;
      finishIntro();
    }, config.revealExitDuration);
  }, [clearTransitionTimer, config.revealExitDuration, finishIntro, reducedMotion]);

  if (stage === 'complete') {
    return null;
  }

  const showNeuralBackdrop =
    stage === 'welcome' ||
    stage === 'welcomeTransition' ||
    stage === 'terminal' ||
    stage === 'terminalExit';

  return (
    <div
      className={`intro-container stage-${stage}`}
      role="region"
      aria-label="Portfolio intro sequence"
    >
      {showNeuralBackdrop && (
        <Suspense fallback={null}>
          <NeuralBackdrop isExiting={stage === 'terminalExit'} />
        </Suspense>
      )}

      {(stage === 'welcome' || stage === 'welcomeTransition') && (
        <WelcomeStage
          duration={config.welcomeDuration}
          holdDuration={config.welcomeHoldDuration}
          exitDuration={config.welcomeTransitionDuration}
          copyrightText={config.copyrightText}
          title={config.welcomeTitle}
          statusMessages={config.statusMessages}
          isExiting={stage === 'welcomeTransition'}
          onComplete={handleWelcomeComplete}
        />
      )}

      {(stage === 'terminal' || stage === 'terminalExit') && (
        <TerminalStage
          duration={config.terminalDuration}
          exitDuration={config.terminalExitDuration}
          lines={config.terminalLines}
          isExiting={stage === 'terminalExit'}
          onComplete={handleTerminalComplete}
        />
      )}

      {(stage === 'reveal' || stage === 'revealExit') && (
        <RevealStage
          stepDuration={config.revealStepDuration}
          holdDuration={config.revealHoldDuration}
          exitDuration={config.revealExitDuration}
          scripts={config.revealScripts}
          isExiting={stage === 'revealExit'}
          onComplete={handleRevealComplete}
        />
      )}
    </div>
  );
};

export default IntroExperience;
