import { useEffect, useRef } from 'react';

interface UseHeroScrollGateOptions {
  enabled: boolean;
  onAttemptScrollDown: () => void;
}

const DOWNWARD_SCROLL_KEYS = new Set(['ArrowDown', 'PageDown', 'End']);
const UPWARD_SCROLL_KEYS = new Set(['ArrowUp', 'PageUp', 'Home']);
const LOCKED_SECTION_HASHES = new Set([
  '#about',
  '#experience',
  '#skills',
  '#projects',
  '#credentials',
  '#contact'
]);

/**
 * Prevents scrolling past the Hero section while locked, intercepting downward
 * scroll, touch, keyboard, and anchor intents to start portrait video playback.
 */
export function useHeroScrollGate({
  enabled,
  onAttemptScrollDown
}: UseHeroScrollGateOptions): void {
  const triggerRef = useRef(onAttemptScrollDown);
  const touchStartYRef = useRef<number | null>(null);
  const armedRef = useRef(false);

  useEffect(() => {
    triggerRef.current = onAttemptScrollDown;
  }, [onAttemptScrollDown]);

  useEffect(() => {
    if (!enabled) {
      armedRef.current = false;
      return;
    }

    // Small grace window avoids stray wheel inertia carried from Stage 1-3 auto-starting the video
    armedRef.current = false;
    const armTimer = window.setTimeout(() => {
      armedRef.current = true;
    }, 280);

    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const triggerIfArmed = () => {
      if (armedRef.current) {
        triggerRef.current();
      }
    };

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (event.deltaY > 1) {
        triggerIfArmed();
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        touchStartYRef.current = event.touches[0].clientY;
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      if (touchStartYRef.current === null || event.touches.length === 0) return;

      const deltaY = touchStartYRef.current - event.touches[0].clientY;
      if (deltaY > 10) {
        touchStartYRef.current = null;
        triggerIfArmed();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);
      if (isEditable) return;

      const isSpace = event.key === ' ' || event.code === 'Space';
      const isInteractive = Boolean(target?.closest('button, a[href]'));

      if (DOWNWARD_SCROLL_KEYS.has(event.key) || (isSpace && !isInteractive)) {
        event.preventDefault();
        triggerIfArmed();
        return;
      }

      if (UPWARD_SCROLL_KEYS.has(event.key)) {
        event.preventDefault();
      }
    };

    const handleAnchorClickCapture = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute('href');
      if (!hash || !LOCKED_SECTION_HASHES.has(hash)) return;

      event.preventDefault();
      triggerRef.current();
    };

    const handleScroll = () => {
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleAnchorClickCapture, true);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.clearTimeout(armTimer);
      armedRef.current = false;
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleAnchorClickCapture, true);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [enabled]);
}
