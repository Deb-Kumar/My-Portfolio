import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import revealAvatar from '../../assets/reveal-avatar.jpg';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RevealStageProps {
  stepDuration: number;
  holdDuration: number;
  exitDuration: number;
  scripts: string[];
  isExiting: boolean;
  onComplete: () => void;
}

/**
 * Stage 3: High-Contrast Monochrome Multi-Language Kinetic Preloader (~2.6s)
 * Deep matte charcoal (#141414), 46px white monochrome avatar emblem,
 * ~450ms script cycling, 450ms English lockup hold, and 0.8s upward curtain wipe.
 */
export const RevealStage: React.FC<RevealStageProps> = ({
  stepDuration,
  holdDuration,
  exitDuration,
  scripts,
  isExiting,
  onComplete
}) => {
  const safeScripts = scripts.length > 0 ? scripts : ['DEV KUMAR PORTFOLIO'];
  const prefersReducedMotion = useReducedMotion();
  const [scriptIndex, setScriptIndex] = useState<number>(0);

  const timersRef = useRef<number[]>([]);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(() => {
        onCompleteRef.current();
      }, 180);
      return () => window.clearTimeout(quickTimer);
    }

    const timers: number[] = [];
    const stepCount = safeScripts.length;

    for (let i = 1; i < stepCount; i++) {
      const t = window.setTimeout(() => {
        setScriptIndex(i);
      }, i * stepDuration);
      timers.push(t);
    }

    // Hold final English lockup before triggering the 0.8s upward curtain wipe
    const lockupTime = (stepCount - 1) * stepDuration + holdDuration;
    const finishTimer = window.setTimeout(() => {
      onCompleteRef.current();
    }, lockupTime);
    timers.push(finishTimer);

    timersRef.current = timers;

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [stepDuration, holdDuration, safeScripts.length, prefersReducedMotion]);

  const effectiveIndex = prefersReducedMotion ? safeScripts.length - 1 : scriptIndex;
  const currentLabel = safeScripts[Math.min(effectiveIndex, safeScripts.length - 1)];
  const isFinalScript = effectiveIndex === safeScripts.length - 1;

  return (
    <motion.div
      aria-live="polite"
      aria-label="Portfolio identity reveal"
      initial={prefersReducedMotion ? false : { y: '0%', backgroundColor: '#000000' }}
      animate={
        isExiting
          ? { y: '-100%', backgroundColor: '#141414' }
          : { y: '0%', backgroundColor: '#141414' }
      }
      transition={
        isExiting
          ? { duration: prefersReducedMotion ? 0 : exitDuration / 1000, ease: [0.76, 0, 0.24, 1] }
          : { duration: 0.28, ease: 'easeOut' }
      }
      className="fixed inset-0 z-50 flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#141414] px-6 text-[#FFFFFF] select-none"
    >
      {/* Centered Vertical Lockup with upward motion stretch/blur on curtain lift */}
      <motion.div
        animate={
          isExiting && !prefersReducedMotion
            ? {
                scaleY: 1.1,
                y: -26,
                filter: 'blur(2px)',
                opacity: 0.85
              }
            : {
                scaleY: 1,
                y: 0,
                filter: 'blur(0px)',
                opacity: 1
              }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : exitDuration / 1000,
          ease: [0.76, 0, 0.24, 1]
        }}
        className="flex origin-center flex-col items-center gap-7 text-center will-change-transform"
      >
        {/* Circular monochrome portrait emblem */}
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 0.86, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-[#FFFFFF]/90 bg-[#141414] shadow-[0_0_48px_rgba(255,255,255,0.2)] sm:h-40 sm:w-40 md:h-44 md:w-44"
        >
          <img
            src={revealAvatar}
            alt="Dev Kumar portrait"
            decoding="async"
            loading="eager"
            className="h-full w-full scale-110 object-cover object-center grayscale contrast-115"
          />
        </motion.div>

        {/* Bold uppercase multi-script title cycling every ~450ms */}
        <div className="flex min-h-[4.2rem] max-w-[92vw] items-center justify-center sm:min-h-[5.2rem]">
          <AnimatePresence mode="wait">
            <motion.p
              key={effectiveIndex}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              className={`font-sans text-[clamp(1.5rem,4.9vw,4.15rem)] leading-[1.15] font-extrabold uppercase ${
                isFinalScript ? 'tracking-[0.14em] text-[#FFFFFF]' : 'tracking-[0.06em] text-[#FFFFFF]/95'
              }`}
            >
              {currentLabel}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Crisp bottom curtain edge accent visible during lift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />
    </motion.div>
  );
};
