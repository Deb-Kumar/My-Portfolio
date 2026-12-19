import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { SOCIAL_LINKS } from '../../data/socialLinks';
import { useTheme } from '../../hooks/useTheme';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useHeroScrollGate } from '../../hooks/useHeroScrollGate';
import { TypewriterHeadline } from '../ui/TypewriterHeadline';

interface HeroSectionProps {
  active: boolean;
  scrollLocked: boolean;
  onVideoComplete: () => void;
}

type VideoPlaybackState = 'frozen' | 'playing' | 'ended';

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DEFAULT_VIDEO_DURATION_SEC = 10;

const SOCIAL_BUTTON_CLASS =
  'group inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/55 text-[#333333] no-underline shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.18] hover:-translate-y-0.5 hover:border-sky-500 hover:bg-gradient-to-br hover:from-[#00f2fe] hover:to-[#0284c7] hover:text-white hover:shadow-[0_8px_22px_rgba(0,242,254,0.45)] dark:border-slate-400/25 dark:bg-white/8 dark:text-slate-200 dark:hover:border-[#00f2fe] dark:hover:from-[#00f2fe] dark:hover:to-[#4facfe] dark:hover:text-[#04060a] dark:hover:shadow-[0_0_24px_rgba(0,242,254,0.65)]';

export const HeroSection: React.FC<HeroSectionProps> = ({
  active,
  scrollLocked,
  onVideoComplete
}) => {
  const [isMuted, setIsMuted] = useState(true);
  const [playbackState, setPlaybackState] = useState<VideoPlaybackState>('frozen');
  const [videoDuration, setVideoDuration] = useState(DEFAULT_VIDEO_DURATION_SEC);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);
  const reducedMotion = useReducedMotion();
  const { isDark } = useTheme();

  const markVideoCompleted = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onVideoComplete();
  }, [onVideoComplete]);

  // Keep video frozen at frame 0 when intro is active or replaying; never autoplay on mount
  useEffect(() => {
    const video = videoRef.current;
    if (!active && video) {
      video.pause();
      if (video.currentTime > 0.01) {
        video.currentTime = 0;
      }
      video.muted = true;
    }
  }, [active]);

  // Watchdog fallback guarantees visitors are never permanently locked if media stalls/fails
  useEffect(() => {
    if (!scrollLocked || playbackState !== 'playing') return;

    const remainingMs = Math.max(1500, Math.ceil((videoDuration - currentTimeSec) * 1000) + 2000);
    const watchdog = window.setTimeout(() => {
      markVideoCompleted();
    }, remainingMs);

    return () => {
      window.clearTimeout(watchdog);
    };
  }, [scrollLocked, playbackState, videoDuration, currentTimeSec, markVideoCompleted]);

  const startScrollTriggeredVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video || !active) return;

    if (playbackState === 'playing' && !video.paused) {
      return;
    }

    // Wheel/touch gestures cannot start unmuted playback cleanly under browser autoplay policies
    if (video.ended || playbackState === 'ended') {
      video.currentTime = 0;
    }
    video.muted = true;
    setIsMuted(true);
    void video.play().catch(() => {
      // If browser blocks playback completely, release lock rather than trapping scroll
      markVideoCompleted();
    });
  }, [active, playbackState, markVideoCompleted]);

  useHeroScrollGate({
    enabled: active && scrollLocked,
    onAttemptScrollDown: startScrollTriggeredVideo
  });

  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      video.muted = false;
      setIsMuted(false);

      if (video.paused || video.ended || playbackState !== 'playing') {
        if (video.ended || playbackState === 'ended') {
          video.currentTime = 0;
        }
        void video.play().catch(() => {
          video.muted = true;
          setIsMuted(true);
        });
      }
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  const handleReplayVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => {});
  };

  const handleVideoLoadedMetadata = () => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      setVideoDuration(video.duration);
    }
  };

  const handleVideoPlay = () => {
    setPlaybackState('playing');
  };

  const handleVideoPause = () => {
    const video = videoRef.current;
    if (video && !video.ended && video.currentTime < 0.08) {
      setPlaybackState('frozen');
      setCurrentTimeSec(0);
    }
  };

  const handleVideoTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    setCurrentTimeSec(video.currentTime);
    if (video.paused && !video.ended && video.currentTime < 0.05) {
      setPlaybackState('frozen');
    }
  };

  const handleVideoEnded = () => {
    setPlaybackState('ended');
    setCurrentTimeSec(videoDuration);
    markVideoCompleted();
  };

  const handleVideoError = () => {
    setPlaybackState('ended');
    markVideoCompleted();
  };

  const progressRatio = videoDuration > 0 ? Math.min(1, Math.max(0, currentTimeSec / videoDuration)) : 0;
  const remainingSec = Math.max(0, Math.ceil(videoDuration - currentTimeSec));

  const renderScrollCue = (centered: boolean) => {
    const alignClass = centered ? 'justify-center' : 'justify-start';
    const cueClass =
      'inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.18em] text-[#525252] dark:text-slate-400';

    if (scrollLocked && playbackState === 'playing') {
      return (
        <div
          aria-live="polite"
          className={`inline-flex flex-col gap-1.5 ${centered ? 'items-center' : 'items-start'}`}
        >
          <span className={cueClass}>
            <span>WATCHING INTRO · {remainingSec}S</span>
          </span>
          <div className="h-[2px] w-36 overflow-hidden rounded-full bg-black/15 dark:bg-white/15">
            <div
              style={{ width: `${Math.round(progressRatio * 100)}%` }}
              className="h-full rounded-full bg-[#0A0A0A] transition-[width] duration-150 ease-linear dark:bg-[#00f2fe]"
            />
          </div>
        </div>
      );
    }

    if (scrollLocked) {
      return (
        <button
          type="button"
          onClick={startScrollTriggeredVideo}
          className={`inline-flex cursor-pointer items-center gap-2 font-mono text-[0.7rem] tracking-[0.18em] text-[#525252] transition-colors hover:text-[#0A0A0A] dark:text-slate-400 dark:hover:text-[#00f2fe] ${alignClass}`}
        >
          <motion.span
            animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown size={14} aria-hidden="true" />
          </motion.span>
          <span>SCROLL DOWN OR PLAY TO START</span>
        </button>
      );
    }

    return (
      <a
        href="#about"
        aria-label="Scroll down to About section"
        className={`inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.18em] text-[#525252] no-underline transition-colors hover:text-[#0A0A0A] dark:text-slate-400 dark:hover:text-[#00f2fe] ${alignClass}`}
      >
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex"
        >
          <ArrowDown size={14} aria-hidden="true" />
        </motion.span>
        <span>SCROLL TO EXPLORE</span>
      </a>
    );
  };

  const isSplit = reducedMotion || active;
  const resumeHref = PROFILE.resumeUrl || '/Dev_Kumar_Resume.pdf';

  return (
    <section
      id="home"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden border-b border-black/10 bg-[#CFD2CF] text-[#0A0A0A] transition-colors duration-300 dark:border-slate-400/15 dark:bg-[#04060a] dark:text-white"
      style={
        isDark
          ? undefined
          : {
              background:
                'linear-gradient(108deg, #CFD2CF 0%, #D6D8D5 42%, #9EA29E 76%, #6B6F6B 100%)'
            }
      }
    >
      {/* Left Editorial Column inside .site-container */}
      <div className="site-container relative z-20 flex flex-col justify-center pt-22 pb-2 md:flex-1 md:pt-20 md:pb-6 lg:pb-8">
        <div
          className={`flex w-full max-w-[660px] flex-col items-center self-center pt-1 text-center md:max-w-[430px] md:items-start md:self-start md:pt-0 md:text-left lg:max-w-[620px] xl:max-w-[660px] ${
            isSplit ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Staggered Eyebrow Badge with Left-to-Right In / Right-to-Left Out Loop */}
          <motion.p
            initial={false}
            animate={isSplit ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, delay: isSplit ? 0.04 : 0, ease: EASE_EDITORIAL }}
            className="mb-3.5 inline-flex items-center gap-2.5 font-mono text-[0.78rem] font-extrabold tracking-[0.2em] text-[#0A0A0A] uppercase sm:text-[0.88rem] dark:text-[#00f2fe]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 animate-pulse rounded-full bg-sky-600 shadow-[0_0_8px_rgba(2,132,199,0.6)] dark:bg-[#00f2fe] dark:shadow-[0_0_10px_rgba(0,242,254,0.85)]"
            />
            <span className={isSplit && !reducedMotion ? 'animate-eyebrow-wipe inline-block' : 'inline-block'}>
              HELLO, I&apos;M {PROFILE.name}
            </span>
          </motion.p>

          {/* Sequential Typing Loop Bold Display Headline */}
          <h1
            aria-label="AI and ML Engineer and Full-Stack Web Developer"
            className="font-hero mb-4 flex flex-col gap-0.5 text-[clamp(1.65rem,6.6vw,2.35rem)] leading-[1.06] font-black tracking-[-0.025em] text-[#0A0A0A] uppercase md:mb-4 md:text-[clamp(1.85rem,3.5vw,2.55rem)] md:leading-[1.05] lg:mb-5 lg:text-[clamp(2.05rem,3.6vw,3.75rem)] lg:leading-[1.04] dark:text-white"
          >
            <TypewriterHeadline active={isSplit} reducedMotion={reducedMotion} />
          </h1>

          {/* Staggered Bio Paragraph */}
          <motion.p
            initial={false}
            animate={isSplit ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: reducedMotion ? 0 : 0.58, delay: isSplit ? 0.36 : 0, ease: EASE_EDITORIAL }}
            className="mb-5 max-w-[46ch] font-sans text-[0.94rem] leading-[1.62] font-semibold tracking-[0.004em] text-[#262626] sm:text-[1.05rem] md:max-w-[38ch] md:text-[0.96rem] md:leading-[1.62] lg:mb-7 lg:max-w-[46ch] lg:text-[1.12rem] lg:leading-[1.72] dark:font-medium dark:text-slate-200"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* Staggered Primary Actions */}
          <motion.div
            initial={false}
            animate={isSplit ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, delay: isSplit ? 0.45 : 0, ease: EASE_EDITORIAL }}
            className="mb-4 flex flex-wrap items-center justify-center gap-3.5 md:mb-5 md:justify-start lg:mb-6 lg:gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="font-hero inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-[0.9rem] font-bold tracking-[0.01em] text-white no-underline shadow-[0_10px_24px_rgba(10,10,10,0.18)] transition-colors hover:bg-[#262626] dark:bg-gradient-to-br dark:from-white dark:to-[#d8f8ff] dark:text-[#04060a] dark:shadow-[0_10px_30px_rgba(0,242,254,0.24)] dark:hover:from-[#00f2fe] dark:hover:to-[#4facfe]"
            >
              <span>View My Work</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </motion.a>

            <motion.a
              href={resumeHref}
              download="Dev_Kumar_Resume.pdf"
              whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="font-hero inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00f2fe] via-[#38bdf8] to-[#0ea5e9] px-6 py-3 text-[0.9rem] font-bold tracking-[0.01em] text-[#04060a] no-underline shadow-[0_10px_24px_rgba(14,165,233,0.28)] transition-all duration-300 hover:brightness-105 hover:shadow-[0_12px_30px_rgba(0,242,254,0.45)] dark:from-[#00f2fe] dark:via-[#22d3ee] dark:to-[#4facfe] dark:text-[#04060a] dark:shadow-[0_10px_28px_rgba(0,242,254,0.32)] dark:hover:shadow-[0_12px_34px_rgba(0,242,254,0.55)]"
            >
              <span>Download CV</span>
              <ArrowDown size={15} aria-hidden="true" />
            </motion.a>
          </motion.div>

          {/* Staggered Direct Profile Links */}
          <motion.div
            initial={false}
            animate={isSplit ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reducedMotion ? 0 : 0.52, delay: isSplit ? 0.53 : 0, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start"
            aria-label="Direct profile links"
          >
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className={SOCIAL_BUTTON_CLASS}
              >
                <span className="inline-flex transition-transform duration-300 ease-out group-hover:scale-110">
                  {item.icon}
                </span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Bottom-left Animated Scroll Cue */}
        <motion.div
          initial={false}
          animate={isSplit ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: isSplit ? 0.62 : 0, ease: EASE_EDITORIAL }}
          className="hidden md:mt-5 md:flex lg:mt-6"
        >
          {renderScrollCue(false)}
        </motion.div>
      </div>

      {/* Full-Viewport Monochrome Studio Speaking Portrait Stage */}
      <div className="relative z-10 mt-1 min-h-[270px] w-full flex-1 overflow-hidden sm:min-h-[340px] max-md:[mask-image:linear-gradient(to_bottom,transparent_0%,#000_16%,#000_100%)] max-md:[-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_16%,#000_100%)] md:absolute md:inset-0 md:mt-0 md:h-full md:min-h-0 md:w-full md:flex-none">
        <video
          ref={videoRef}
          src="/hero-portrait.mp4"
          poster="/hero-portrait-poster.jpg"
          width={1920}
          height={1080}
          playsInline
          muted={isMuted}
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate"
          aria-label="Dev Kumar speaking portrait video"
          onLoadedMetadata={handleVideoLoadedMetadata}
          onPlay={handleVideoPlay}
          onPause={handleVideoPause}
          onTimeUpdate={handleVideoTimeUpdate}
          onEnded={handleVideoEnded}
          onError={handleVideoError}
          className={`pointer-events-none absolute inset-0 block h-full w-full object-cover object-[76%_bottom] transition-[filter] duration-500 md:object-[82%_bottom] lg:object-right-bottom ${
            isDark ? 'brightness-[0.82] contrast-[1.12]' : ''
          }`}
        />

        {/* Desktop & Tablet Dark Theme Studio Relight Vignette */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 hidden transition-opacity duration-500 md:block ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'linear-gradient(104deg, #04060a 0%, #050810 26%, rgba(5, 8, 16, 0.88) 38%, rgba(5, 8, 16, 0.32) 52%, rgba(4, 6, 10, 0.12) 64%, transparent 100%), radial-gradient(ellipse 54% 72% at 68% 55%, transparent 24%, rgba(4, 6, 10, 0.54) 72%, rgba(4, 6, 10, 0.92) 100%), radial-gradient(circle at 69% 46%, rgba(0, 242, 254, 0.08) 0%, transparent 54%), linear-gradient(to top, #04060a 0%, transparent 16%)'
          }}
        />

        {/* Mobile Dark Theme Studio Relight Vignette */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 md:hidden ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'linear-gradient(to bottom, #04060a 0%, rgba(5, 8, 16, 0.52) 34%, transparent 65%), radial-gradient(ellipse 68% 72% at 62% 58%, transparent 28%, rgba(4, 6, 10, 0.85) 100%), linear-gradient(to top, #04060a 0%, transparent 20%)'
          }}
        />
      </div>

      {/* Bottom-right Video Sound & Replay pill */}
      <div className="absolute right-3 bottom-12 z-30 flex items-center gap-2 sm:right-6 md:bottom-6">
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={
            isMuted
              ? playbackState === 'playing'
                ? 'Unmute portrait video'
                : 'Play portrait video with sound'
              : 'Mute portrait video'
          }
          className="inline-flex min-w-[118px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0A0A0A]/90 px-4 py-2 font-mono text-[0.72rem] font-medium text-white shadow-[0_10px_28px_rgba(0,0,0,0.32)] backdrop-blur-md transition-transform hover:-translate-y-0.5 dark:border-slate-400/25 dark:bg-[#090d16]/88 dark:hover:border-[#00f2fe]/45"
        >
          {isMuted ? (
            <>
              <VolumeX size={14} aria-hidden="true" />
              <span>Play Sound</span>
            </>
          ) : (
            <>
              <Volume2 size={14} className="text-[#00f2fe]" aria-hidden="true" />
              <span>Sound On</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReplayVideo}
          aria-label="Replay portrait video"
          title="Replay portrait video"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0A0A0A]/90 text-white shadow-[0_10px_28px_rgba(0,0,0,0.32)] backdrop-blur-md transition-transform hover:-translate-y-0.5 dark:border-slate-400/25 dark:bg-[#090d16]/88 dark:hover:border-[#00f2fe]/45"
        >
          <RotateCcw size={13} aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Scroll Cue */}
      <div className="relative z-20 flex justify-center py-3.5 text-center md:hidden">
        {renderScrollCue(true)}
      </div>
    </section>
  );
};
