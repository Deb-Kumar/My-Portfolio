import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TerminalStageProps {
  duration: number;
  exitDuration: number;
  lines: string[];
  isExiting: boolean;
  onComplete: () => void;
}

/**
 * Phase 1: macOS Terminal Preloader (~2.8s)
 * Deep obsidian backdrop, sequential typewriter script with active-line focus,
 * and scale-down fade to #000000 before mounting Phase 2.
 */
export const TerminalStage: React.FC<TerminalStageProps> = ({
  duration,
  exitDuration,
  lines,
  isExiting,
  onComplete
}) => {
  const line0 = lines[0] || '$ git init && git add .';
  const line1 = lines[1] || '$ git present --portfolio="DEV KUMAR"';
  const line2 = lines[2] || '$ compiling...';
  const line3 = lines[3] || 'localhost:5173 -> Ready';

  const prefersReducedMotion = useReducedMotion();
  const [typed, setTyped] = useState<[string, string, string, string]>(['', '', '', '']);
  const [activeLine, setActiveLine] = useState<number>(0);

  const timeoutsRef = useRef<number[]>([]);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(() => {
        onCompleteRef.current();
      }, 200);
      return () => window.clearTimeout(quickTimer);
    }

    const scale = duration / 2800;

    const scheduleLine = (
      lineIdx: 0 | 1 | 2 | 3,
      fullText: string,
      startMs: number,
      spanMs: number
    ) => {
      const charDelay = spanMs / Math.max(1, fullText.length);
      const tStart = window.setTimeout(() => {
        setActiveLine(lineIdx);
      }, startMs);
      timeoutsRef.current.push(tStart);

      for (let i = 1; i <= fullText.length; i++) {
        const t = window.setTimeout(() => {
          setTyped((prev) => {
            const next: [string, string, string, string] = [...prev];
            next[lineIdx] = fullText.slice(0, i);
            return next;
          });
        }, startMs + i * charDelay);
        timeoutsRef.current.push(t);
      }
    };

    scheduleLine(0, line0, 120 * scale, 520 * scale);
    scheduleLine(1, line1, 700 * scale, 680 * scale);
    scheduleLine(2, line2, 1450 * scale, 420 * scale);
    scheduleLine(3, line3, 1980 * scale, 420 * scale);

    const tComplete = window.setTimeout(() => {
      onCompleteRef.current();
    }, duration);
    timeoutsRef.current.push(tComplete);

    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
      timeoutsRef.current = [];
    };
  }, [duration, line0, line1, line2, line3, prefersReducedMotion]);

  const displayed: [string, string, string, string] = prefersReducedMotion
    ? [line0, line1, line2, line3]
    : typed;
  const currentActive = prefersReducedMotion ? 3 : activeLine;

  const renderCursor = (lineIdx: number) =>
    currentActive === lineIdx ? (
      <motion.span
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        className="ml-1 inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-[#38BDF8]"
      />
    ) : null;

  const renderCommandText = (text: string) => {
    const hasPrompt = text.startsWith('$ ');
    const prompt = hasPrompt ? '$ ' : '';
    const cmd = hasPrompt ? text.slice(2) : text;
    const flagIndex = cmd.indexOf('--');

    return (
      <>
        {prompt && <span className="font-semibold text-[#38BDF8]">{prompt}</span>}
        {flagIndex >= 0 ? (
          <>
            <span className="text-slate-200">{cmd.slice(0, flagIndex)}</span>
            <span className="text-sky-300">{cmd.slice(flagIndex)}</span>
          </>
        ) : (
          <span className="text-slate-200">{cmd}</span>
        )}
      </>
    );
  };

  const renderReadyLine = (text: string) => {
    const marker = '->';
    const arrowIndex = text.indexOf(marker);
    if (arrowIndex === -1) {
      return <span className="font-medium text-[#38BDF8]">{text}</span>;
    }

    const leftPart = text.slice(0, arrowIndex).trimEnd();
    const rightPart = text.slice(arrowIndex);

    return (
      <>
        <span className="font-medium text-[#38BDF8]">{leftPart}</span>
        {rightPart && <span className="ml-1.5 font-semibold text-[#34D399]">{rightPart}</span>}
      </>
    );
  };

  return (
    <motion.div
      aria-live="polite"
      initial={prefersReducedMotion ? false : { backgroundColor: 'rgba(6, 7, 13, 0)' }}
      animate={{
        backgroundColor: isExiting ? '#000000' : 'rgba(6, 7, 13, 0.36)'
      }}
      transition={{ duration: prefersReducedMotion ? 0 : exitDuration / 1000, ease: 'easeOut' }}
      className="fixed inset-0 z-10 flex h-dvh w-full items-center justify-center px-4"
    >
      <motion.div
        role="region"
        aria-label="Terminal boot simulation"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={
          isExiting
            ? { opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : isExiting ? exitDuration / 1000 : 0.35,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="w-[min(520px,90vw)] overflow-hidden rounded-xl border border-white/10 bg-[#0D1017]/90 backdrop-blur-md shadow-[0_24px_64px_rgba(0,0,0,0.85),0_0_40px_rgba(56,189,248,0.08)]"
      >
        {/* Darker macOS Title Bar */}
        <div className="flex items-center gap-3 border-b border-white/6 bg-[#090B10] px-4 py-2.5">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="font-mono text-[12px] tracking-wide text-slate-500">bash</span>
        </div>

        {/* Sequential Typewriter Body with Active-Line Focus */}
        <div className="flex min-h-[168px] flex-col gap-2.5 p-5 font-mono text-[13px] leading-relaxed sm:text-[14px]">
          {(displayed[0] || currentActive === 0) && (
            <div
              className={`break-all transition-opacity duration-200 ${
                currentActive > 0 ? 'opacity-50' : 'opacity-100'
              }`}
            >
              {renderCommandText(displayed[0])}
              {renderCursor(0)}
            </div>
          )}

          {(displayed[1] || currentActive === 1) && (
            <div
              className={`break-all transition-opacity duration-200 ${
                currentActive > 1 ? 'opacity-50' : 'opacity-100'
              }`}
            >
              {renderCommandText(displayed[1])}
              {renderCursor(1)}
            </div>
          )}

          {(displayed[2] || currentActive === 2) && (
            <div
              className={`break-all transition-opacity duration-200 ${
                currentActive > 2 ? 'opacity-50' : 'opacity-100'
              }`}
            >
              {renderCommandText(displayed[2])}
              {renderCursor(2)}
            </div>
          )}

          {(displayed[3] || currentActive === 3) && (
            <div className="break-all">
              {renderReadyLine(displayed[3])}
              {renderCursor(3)}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
