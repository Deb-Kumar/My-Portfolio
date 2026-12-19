import React, { useEffect, useState } from 'react';

interface TypewriterHeadlineProps {
  active: boolean;
  reducedMotion: boolean;
}

const LINES = ['AI & ML ENGINEER', '& FULL-STACK', 'WEB DEVELOPER'] as const;
const TOTAL_CHARS = LINES[0].length + LINES[1].length + LINES[2].length;

/**
 * Sequential 3-line typewriter loop with zero layout shift (backed by invisible
 * line placeholders) and a blinking cyan cursor tracking the active line.
 */
export const TypewriterHeadline: React.FC<TypewriterHeadlineProps> = ({ active, reducedMotion }) => {
  const [charCount, setCharCount] = useState(TOTAL_CHARS);

  useEffect(() => {
    if (reducedMotion || !active) {
      return;
    }

    let timerId: number | null = null;
    let cancelled = false;
    let count = 0;
    let direction: 'typing' | 'erasing' = 'typing';

    const step = () => {
      if (cancelled) return;

      if (direction === 'typing') {
        count += 1;
        setCharCount(count);
        if (count >= TOTAL_CHARS) {
          direction = 'erasing';
          timerId = window.setTimeout(step, 2800);
        } else {
          timerId = window.setTimeout(step, 52);
        }
      } else {
        count -= 1;
        setCharCount(count);
        if (count <= 0) {
          direction = 'typing';
          timerId = window.setTimeout(step, 380);
        } else {
          timerId = window.setTimeout(step, 24);
        }
      }
    };

    timerId = window.setTimeout(() => {
      if (cancelled) return;
      count = 0;
      setCharCount(0);
      timerId = window.setTimeout(step, 140);
    }, 180);

    return () => {
      cancelled = true;
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [active, reducedMotion]);

  const effectiveCount = reducedMotion || !active ? TOTAL_CHARS : charCount;

  const line0Count = Math.min(LINES[0].length, effectiveCount);
  const line1Count = Math.min(LINES[1].length, Math.max(0, effectiveCount - LINES[0].length));
  const line2Count = Math.min(
    LINES[2].length,
    Math.max(0, effectiveCount - LINES[0].length - LINES[1].length)
  );

  const activeLineIndex =
    effectiveCount <= LINES[0].length
      ? 0
      : effectiveCount <= LINES[0].length + LINES[1].length
        ? 1
        : 2;

  const renderCursor = (lineIndex: number) => {
    if (reducedMotion || !active || activeLineIndex !== lineIndex) return null;
    return (
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.82em] w-[0.09em] translate-y-[0.06em] animate-pulse rounded-xs bg-sky-600 dark:bg-[#00f2fe]"
      />
    );
  };

  const line1Typed = LINES[1].slice(0, line1Count);

  return (
    <>
      {/* Line 1: AI & ML ENGINEER */}
      <span aria-hidden="true" className="relative block overflow-hidden py-0.5">
        <span className="invisible block select-none sm:whitespace-nowrap">{LINES[0]}</span>
        <span className="absolute inset-0 block py-0.5 sm:whitespace-nowrap">
          {LINES[0].slice(0, line0Count)}
          {renderCursor(0)}
        </span>
      </span>

      {/* Line 2: & FULL-STACK */}
      <span aria-hidden="true" className="relative block overflow-hidden py-0.5">
        <span className="invisible block select-none sm:whitespace-nowrap">{LINES[1]}</span>
        <span className="absolute inset-0 block py-0.5 sm:whitespace-nowrap">
          {line1Typed.length > 0 && (
            <span className="text-sky-700 dark:text-[#00f2fe]">{line1Typed[0]}</span>
          )}
          {line1Typed.slice(1)}
          {renderCursor(1)}
        </span>
      </span>

      {/* Line 3: WEB DEVELOPER */}
      <span aria-hidden="true" className="relative block overflow-hidden py-0.5">
        <span className="invisible block select-none sm:whitespace-nowrap">{LINES[2]}</span>
        <span className="absolute inset-0 block py-0.5 sm:whitespace-nowrap">
          <span className="animate-hero-shimmer bg-gradient-to-r from-[#0A0A0A] via-[#0284c7] to-[#0A0A0A] bg-clip-text text-transparent dark:from-white dark:via-[#00f2fe] dark:to-[#a5f3fc]">
            {LINES[2].slice(0, line2Count)}
          </span>
          {renderCursor(2)}
        </span>
      </span>
    </>
  );
};
