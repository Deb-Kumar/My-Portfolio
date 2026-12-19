import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Lightbulb, Rocket } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface WelcomeStageProps {
  duration: number;
  holdDuration: number;
  exitDuration: number;
  copyrightText: string;
  title: string;
  statusMessages: string[];
  isExiting: boolean;
  onComplete: () => void;
}

const STAGE_ICONS = [Rocket, Lightbulb, Globe];

export const WelcomeStage: React.FC<WelcomeStageProps> = ({
  duration,
  holdDuration,
  exitDuration,
  copyrightText,
  title,
  statusMessages,
  isExiting,
  onComplete
}) => {
  const [progress, setProgress] = useState<number>(0);
  const [milestoneIndex, setMilestoneIndex] = useState<number>(0);
  const completedRef = useRef<boolean>(false);
  const holdTimerRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    completedRef.current = false;
    const effectiveDuration = prefersReducedMotion ? Math.min(duration, 220) : duration;
    const effectiveHold = prefersReducedMotion ? 0 : holdDuration;
    const startTime = performance.now();
    let animationFrameId = 0;

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(1, elapsed / effectiveDuration);

      // Organic hybrid ease-in-out curve so progress feels responsive rather than robotic
      const easeInOut = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const easedT = prefersReducedMotion ? t : 0.65 * t + 0.35 * easeInOut;
      const currentProgress = Math.min(100, easedT * 100);

      setProgress(currentProgress);

      if (statusMessages.length > 0) {
        const rawIndex = currentProgress <= 33 ? 0 : currentProgress <= 66 ? 1 : 2;
        setMilestoneIndex(Math.min(statusMessages.length - 1, rawIndex));
      }

      if (t < 1) {
        animationFrameId = requestAnimationFrame(tick);
      } else if (!completedRef.current) {
        completedRef.current = true;
        if (effectiveHold > 0) {
          holdTimerRef.current = window.setTimeout(() => {
            onCompleteRef.current();
          }, effectiveHold);
        } else {
          onCompleteRef.current();
        }
      }
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
    };
  }, [duration, holdDuration, statusMessages, prefersReducedMotion]);

  const ActiveIcon = STAGE_ICONS[milestoneIndex % STAGE_ICONS.length];
  const activeStatus = statusMessages[milestoneIndex] || '';

  // Left-to-right gradient illumination synced to 0% -> 100% progress
  const revealEdge = prefersReducedMotion ? 100 : Math.min(100, Math.max(0, progress));
  const revealMask =
    revealEdge <= 0
      ? 'linear-gradient(90deg, transparent 0%, transparent 100%)'
      : revealEdge >= 100
        ? 'linear-gradient(90deg, #000 0%, #000 100%)'
        : `linear-gradient(90deg, #000 0%, #000 ${Math.max(0, revealEdge - 10).toFixed(2)}%, transparent ${Math.min(100, revealEdge + 4).toFixed(2)}%)`;

  return (
    <motion.div
      aria-live="polite"
      initial={false}
      animate={
        isExiting
          ? { opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: prefersReducedMotion ? 0 : exitDuration / 1000, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-10 flex h-dvh w-full flex-col items-center justify-center bg-transparent px-3 select-none sm:px-6"
    >
      {/* Faint radial-masked architectural grid for depth */}
      <div
        aria-hidden="true"
        className="hero-backdrop-grid pointer-events-none absolute inset-0 opacity-25"
      />

      {/* Subtle radial spotlight behind center text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[340px] w-[min(1200px,94vw)] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,rgba(56,189,248,0.04)_38%,transparent_72%)] blur-2xl"
      />

      {/* Top-Left Copyright */}
      <motion.span
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: prefersReducedMotion ? 0 : 0.1, duration: 0.45 }}
        className="absolute top-6 left-6 font-sans text-[13px] font-medium tracking-wide text-[#9CA3AF] sm:left-8"
      >
        {copyrightText}
      </motion.span>

      {/* Center Content */}
      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <motion.h1
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0, letterSpacing: '0.08em' }
              : { opacity: 0.9, y: 10, letterSpacing: '0.13em' }
          }
          animate={{ opacity: 1, y: 0, letterSpacing: '0.08em' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-block font-sans text-[clamp(1.2rem,5.9vw,8.2rem)] leading-[1.08] font-extrabold whitespace-nowrap uppercase"
        >
          {/* Base unlit charcoal text (always visible ahead of the progress sweep) */}
          <span className="text-[#262626]">{title}</span>

          {/* Left-to-right glowing cyan-white gradient revealed up to current % */}
          <span
            aria-hidden="true"
            style={{
              maskImage: revealMask,
              WebkitMaskImage: revealMask,
              filter: 'drop-shadow(0 0 14px rgba(56, 189, 248, 0.38))'
            }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-[#bae6fd] to-[#38bdf8] bg-clip-text text-transparent"
          >
            {title}
          </span>
        </motion.h1>

        {/* Inline Progress Row: glowing cyan icon left, 4px neon bar + spark tip, percentage right */}
        <div className="mt-10 flex flex-col items-center sm:mt-12">
          <div className="flex items-center gap-3.5">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
              <AnimatePresence mode="wait">
                <motion.span
                  key={milestoneIndex}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-flex text-[#38BDF8] drop-shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                >
                  <ActiveIcon size={18} strokeWidth={1.9} />
                </motion.span>
              </AnimatePresence>
            </div>

            <div
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              className="relative h-[4px] w-[min(520px,64vw)] rounded-full bg-[#222222] sm:w-[min(520px,74vw)]"
            >
              <div
                style={{ width: `${progress}%` }}
                className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#00F2FE] shadow-[0_0_14px_rgba(56,189,248,0.8)]"
              >
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ['-120%', '240%'] }}
                    transition={{ duration: 1.15, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/65 to-transparent"
                  />
                )}
              </div>

              {/* Leading glow spark dot at fill edge */}
              <div
                aria-hidden="true"
                style={{ left: `${progress}%` }}
                className="pointer-events-none absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_#00F2FE,0_0_18px_#38BDF8]"
              />
            </div>

            <span className="w-10 text-right font-mono text-[12px] font-medium tabular-nums text-[#38BDF8]/90">
              {Math.round(progress)}%
            </span>
          </div>

          {/* Status Micro-Copy beneath the progress bar */}
          <div className="mt-4 flex h-5 items-center justify-center" aria-atomic="true">
            <AnimatePresence mode="wait">
              <motion.span
                key={milestoneIndex}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="font-sans text-[13px] tracking-[0.06em] text-[#CBD5E1]"
              >
                {activeStatus}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
