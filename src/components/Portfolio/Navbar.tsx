import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Menu, Moon, RotateCcw, Sun, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import dkLogo from '../../assets/dk-logo.png';

interface NavbarProps {
  scrollLocked?: boolean;
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#credentials', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' }
];

export const Navbar: React.FC<NavbarProps> = ({ scrollLocked = false, onReplayIntro }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [isOverHero, setIsOverHero] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const activeLockUntilRef = useRef<number>(0);
  const { isDark, toggleTheme } = useTheme();

  const rawScrollProgress = useMotionValue(0);
  const scaleX = useSpring(rawScrollProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001
  });

  // Deterministic active section, hero overlap, and scroll progress hairline tracking
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;

      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress =
        scrollLocked || maxScroll <= 2 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));
      rawScrollProgress.set(progress);

      const homeEl = document.getElementById('home');
      setIsOverHero(homeEl ? homeEl.getBoundingClientRect().bottom > 96 : false);

      if (scrollLocked || maxScroll <= 2) {
        setActiveId('home');
        return;
      }

      if (performance.now() < activeLockUntilRef.current) {
        return;
      }

      const nearBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 80;
      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      const thresholdY = Math.min(240, Math.max(165, window.innerHeight * 0.28));
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = requestAnimationFrame(updateActive);
    };

    const clearClickLock = () => {
      activeLockUntilRef.current = 0;
    };

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', clearClickLock, { passive: true });
    window.addEventListener('touchstart', clearClickLock, { passive: true });

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', clearClickLock);
      window.removeEventListener('touchstart', clearClickLock);
    };
  }, [scrollLocked, rawScrollProgress]);

  // Close mobile drawer on Escape or outside click
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [menuOpen]);

  const handleLinkClick = (id?: string) => {
    setMenuOpen(false);
    if (id && !scrollLocked) {
      activeLockUntilRef.current = performance.now() + 1150;
      setActiveId(id);
    }
  };

  const resumeHref = PROFILE.resumeUrl || '/Dev_Kumar_Resume.pdf';
  const navSurfaceClass = isDark
    ? isOverHero
      ? 'border-white/14 bg-[#070b14]/82 text-white shadow-[0_12px_35px_rgba(0,0,0,0.55)]'
      : 'border-slate-400/20 bg-[#090d16]/88 text-white shadow-[0_12px_35px_rgba(0,0,0,0.55)]'
    : isOverHero
      ? 'border-white/75 bg-white/76 text-[#0A0A0A] ring-1 ring-slate-900/8 shadow-[0_14px_34px_rgba(15,23,42,0.10)]'
      : 'border-slate-200/90 bg-white/92 text-[#0A0A0A] ring-1 ring-slate-900/6 shadow-[0_14px_34px_rgba(15,23,42,0.10)]';

  const nextThemeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header
      ref={headerRef}
      className="site-nav-container pointer-events-none fixed inset-x-0 top-0 z-40 pt-4"
    >
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-full border px-3.5 py-2.5 backdrop-blur-2xl transition-all duration-300 sm:gap-4 sm:px-6 ${navSurfaceClass}`}
      >
        {/* Left: DK Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          aria-label={`${PROFILE.name} — Home`}
          className="inline-flex shrink-0 items-center no-underline transition-opacity hover:opacity-85"
        >
          <img
            src={dkLogo}
            alt=""
            aria-hidden="true"
            className="h-6 w-auto shrink-0 object-contain drop-shadow-[0_1px_2px_rgba(10,10,10,0.14)] sm:h-7 dark:drop-shadow-[0_0_8px_rgba(0,242,254,0.28)]"
          />
        </a>

        {/* Center: Home  About  Experience  Skills  Projects  Contact */}
        <ul className="hidden items-center gap-1 lg:flex" role="list">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(id)}
                  className={`relative inline-block rounded-full px-3.5 py-1.5 text-[0.86rem] font-medium no-underline transition-all duration-200 ease-out hover:scale-[1.08] ${
                    isDark
                      ? isActive
                        ? 'font-semibold text-[#00f2fe]'
                        : 'text-slate-300 hover:text-[#00f2fe]'
                      : isActive
                        ? 'font-semibold text-[#0284c7]'
                        : 'text-slate-600 hover:text-[#0284c7]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 -z-10 rounded-full border ${
                        isDark
                          ? 'border-[#00f2fe]/35 bg-[#00f2fe]/12'
                          : 'border-sky-500/30 bg-white shadow-[0_3px_10px_rgba(2,132,199,0.14)]'
                      }`}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Theme Switcher + Replay Intro + Resume Download + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={nextThemeLabel}
            title={nextThemeLabel}
            onClick={toggleTheme}
            className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors duration-300 ${
              isDark
                ? 'border-[#00f2fe]/40 bg-[#0d1526] shadow-[0_0_14px_rgba(0,242,254,0.18)] hover:border-[#00f2fe]/70'
                : 'border-slate-900/12 bg-slate-200/90 shadow-inner hover:border-sky-500/50'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none flex w-full items-center justify-between px-1"
            >
              <Sun
                size={11}
                className={isDark ? 'text-slate-500' : 'text-amber-500 opacity-0'}
              />
              <Moon
                size={11}
                className={isDark ? 'text-[#00f2fe] opacity-0' : 'text-slate-500'}
              />
            </span>
            <motion.span
              aria-hidden="true"
              animate={{ x: isDark ? 24 : 0 }}
              transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              className={`absolute left-1 flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
                isDark
                  ? 'bg-[#00f2fe] text-[#04060a] shadow-[0_0_12px_rgba(0,242,254,0.75)]'
                  : 'bg-white text-amber-500 shadow-[0_2px_6px_rgba(15,23,42,0.18)]'
              }`}
            >
              {isDark ? <Moon size={13} /> : <Sun size={13} />}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onReplayIntro();
            }}
            title="Replay opening animation sequence"
            className={`hidden cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-sans text-[0.84rem] font-medium transition-all md:inline-flex sm:text-[0.86rem] ${
              isDark
                ? 'border-slate-400/25 bg-slate-900/70 text-slate-300 hover:border-[#00f2fe] hover:text-[#00f2fe]'
                : 'border-slate-900/12 bg-white/85 text-slate-800 shadow-[0_2px_8px_rgba(15,23,42,0.05)] hover:border-sky-500/60 hover:bg-sky-50 hover:text-sky-700'
            }`}
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Replay Intro</span>
          </button>

          <a
            href={resumeHref}
            download="Dev_Kumar_Resume.pdf"
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-sans text-[0.84rem] font-semibold no-underline transition-all hover:-translate-y-0.5 sm:px-4 sm:text-[0.86rem] ${
              isDark
                ? 'bg-white text-[#04060a] hover:bg-[#00f2fe]'
                : 'bg-[#0A0A0A] text-white shadow-[0_6px_16px_rgba(15,23,42,0.18)] hover:bg-[#0284c7] hover:shadow-[0_8px_20px_rgba(2,132,199,0.32)]'
            }`}
          >
            <span>Resume</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border lg:hidden ${
              isDark
                ? 'border-slate-400/25 bg-slate-900/80 text-white'
                : 'border-slate-900/12 bg-white/85 text-[#0A0A0A] shadow-[0_2px_8px_rgba(15,23,42,0.05)]'
            }`}
          >
            {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>

        {/* Scroll progress hairline synced to page scroll */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className={`pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left ${
            isDark
              ? 'bg-gradient-to-r from-[#00f2fe] via-[#4facfe] to-[#00f2fe]/70'
              : 'bg-gradient-to-r from-[#0284c7] via-[#00f2fe] to-[#0ea5e9]'
          }`}
        />
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto mt-2.5 flex w-full flex-col gap-2 rounded-2xl border p-4 backdrop-blur-xl lg:hidden ${
              isDark
                ? 'border-slate-400/20 bg-[#090d16]/95 text-white'
                : 'border-black/10 bg-white/95 text-[#0A0A0A]'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href.slice(1))}
                className={`origin-left rounded-lg px-2 py-1.5 text-[0.95rem] no-underline transition-all duration-200 hover:scale-[1.04] ${
                  isDark
                    ? activeId === link.href.slice(1)
                      ? 'bg-[#00f2fe]/10 font-semibold text-[#00f2fe]'
                      : 'text-slate-300 hover:text-[#00f2fe]'
                    : activeId === link.href.slice(1)
                      ? 'bg-sky-50 font-semibold text-[#0284c7]'
                      : 'text-[#525252] hover:text-[#0284c7]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              onClick={toggleTheme}
              className={`mt-1 inline-flex cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 text-left font-sans text-[0.88rem] font-medium ${
                isDark
                  ? 'border-slate-400/25 bg-slate-900/70 text-slate-200'
                  : 'border-slate-900/12 bg-slate-100/80 text-[#0A0A0A]'
              }`}
            >
              <span>{isDark ? 'Dark Theme' : 'Light Theme'}</span>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-6 w-11 items-center rounded-full border p-0.5 transition-colors ${
                  isDark
                    ? 'border-[#00f2fe]/45 bg-[#0d1526]'
                    : 'border-slate-900/12 bg-slate-200'
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-200 ${
                    isDark
                      ? 'translate-x-5 bg-[#00f2fe] text-[#04060a]'
                      : 'translate-x-0 bg-white text-amber-500 shadow-sm'
                  }`}
                >
                  {isDark ? <Moon size={11} /> : <Sun size={11} />}
                </span>
              </span>
            </button>
            <a
              href={resumeHref}
              download="Dev_Kumar_Resume.pdf"
              onClick={() => handleLinkClick()}
              className={`inline-flex items-center justify-between rounded-xl px-4 py-2.5 font-mono text-[0.82rem] font-bold no-underline ${
                isDark ? 'bg-white text-[#04060a]' : 'bg-[#0A0A0A] text-white'
              }`}
            >
              <span>Download Resume (PDF)</span>
              <ArrowDown size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onReplayIntro();
              }}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-left font-mono text-[0.8rem] ${
                isDark
                  ? 'border-[#00f2fe]/35 bg-[#00f2fe]/10 text-[#00f2fe]'
                  : 'border-black/15 bg-black/5 text-[#0A0A0A]'
              }`}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Replay Intro Sequence</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
