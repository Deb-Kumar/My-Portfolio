import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  BrainCircuit,
  Building2,
  Calendar,
  ChevronDown,
  Cloud,
  Code2,
  ExternalLink,
  MapPin
} from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SpotlightCard } from '../ui/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

const ORG_ICONS = [Code2, Cloud, BrainCircuit];

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
  expanded: boolean;
  onToggleExpand: () => void;
  reducedMotion: boolean;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  item,
  index,
  expanded,
  onToggleExpand,
  reducedMotion
}) => {
  const Icon = ORG_ICONS[index % ORG_ICONS.length];

  return (
    <div className="relative rounded-[20px]">
      <SpotlightCard as="article" className="p-5 sm:p-8">
        <div className="flex flex-col gap-4 sm:gap-5">
          {/* Header: Org Logo Monogram + Title + Duration */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-600/25 bg-gradient-to-br from-sky-500/15 to-cyan-500/10 text-sky-700 shadow-sm sm:h-12 sm:w-12 dark:border-[#00f2fe]/35 dark:from-[#00f2fe]/15 dark:to-[#4facfe]/10 dark:text-[#00f2fe] dark:shadow-[0_0_18px_rgba(0,242,254,0.18)]">
                <Icon size={20} aria-hidden="true" />
                <span className="absolute -right-1.5 -bottom-1.5 rounded-md border border-black/10 bg-white px-1.5 py-0.5 font-mono text-[0.6rem] font-extrabold text-[#0A0A0A] shadow-xs dark:border-slate-400/25 dark:bg-[#090d16] dark:text-[#00f2fe]">
                  {item.shortOrg}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[0.68rem] font-extrabold tracking-[0.12em] text-sky-700 uppercase sm:text-[0.72rem] sm:tracking-[0.14em] dark:text-[#00f2fe]">
                    {item.indexLabel} · {item.domain}
                  </span>
                </div>
                <h3 className="font-hero text-[1.12rem] leading-tight font-black tracking-tight text-[#0A0A0A] sm:text-[1.4rem] dark:text-white">
                  {item.role}
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.86rem] font-bold text-slate-700 sm:text-[0.9rem] dark:text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 size={14} className="shrink-0 text-sky-600 dark:text-[#00f2fe]" aria-hidden="true" />
                    <span>{item.organization}</span>
                  </span>
                  {item.initiative && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-black/10 bg-black/4 px-2.5 py-1 font-mono text-[0.72rem] font-semibold text-slate-700 dark:border-white/12 dark:bg-white/6 dark:text-slate-300">
                      <span className="text-[0.68rem] opacity-80">Associated Initiative:</span>
                      {item.initiative === 'Accenture' ? (
                        <svg
                          viewBox="0 0 110 30"
                          className="h-[22px] w-auto text-[#0A0A0A] dark:text-white"
                          role="img"
                          aria-label="Accenture"
                        >
                          <path
                            d="M52 2.5 L62.5 6.8 L52 11.1 L52 8.4 L57.4 6.8 L52 5.2 Z"
                            fill="#A100FF"
                          />
                          <text
                            x="0"
                            y="24"
                            fill="currentColor"
                            fontFamily="Montserrat, Inter, Arial, sans-serif"
                            fontSize="19"
                            fontWeight="800"
                            letterSpacing="-0.6"
                          >
                            accenture
                          </text>
                        </svg>
                      ) : (
                        <span>{item.initiative}</span>
                      )}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {item.duration && (
              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.74rem] font-semibold text-slate-600 dark:text-slate-300">
                  <Calendar size={13} className="text-sky-600 dark:text-[#00f2fe]" aria-hidden="true" />
                  {item.duration}
                </span>
              </div>
            )}
          </div>

          {item.location && (
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.76rem] font-medium text-slate-600 dark:text-slate-300">
              <MapPin size={13} className="shrink-0 text-sky-600 dark:text-[#00f2fe]" aria-hidden="true" />
              <span>{item.location}</span>
            </p>
          )}

          {/* Description */}
          <p className="text-[0.94rem] leading-[1.68] font-medium text-slate-700 sm:text-[0.98rem] dark:text-slate-200">
            {item.summary}
          </p>

          {/* Achievement / Certificate Preview Badge */}
          {item.achievement && (
            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/8 px-3.5 py-2.5 text-[0.84rem] font-semibold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-200">
              <Award size={16} className="shrink-0 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
              <span>{item.achievement}</span>
            </div>
          )}

          {/* Technology Badges + Right-Aligned Credential Link */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-sky-600/20 bg-sky-500/8 px-2.5 py-1 font-mono text-[0.74rem] font-semibold text-sky-800 dark:border-[#00f2fe]/25 dark:bg-[#00f2fe]/10 dark:text-[#a5f3fc]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(item.credentialUrl || item.credentialLabel) &&
              (item.credentialUrl ? (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-sky-600/35 bg-sky-500/12 px-3 py-1 font-mono text-[0.74rem] font-bold text-sky-800 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-600 hover:bg-sky-500/20 dark:border-[#00f2fe]/40 dark:bg-[#00f2fe]/12 dark:text-[#00f2fe] dark:hover:border-[#00f2fe] dark:hover:bg-[#00f2fe]/22"
                >
                  <span>{item.credentialLabel ?? 'Credential Link'}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="Add credentialUrl in portfolioData.ts"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-sky-600/35 bg-sky-500/12 px-3 py-1 font-mono text-[0.74rem] font-bold text-sky-800 dark:border-[#00f2fe]/40 dark:bg-[#00f2fe]/12 dark:text-[#00f2fe]"
                >
                  <span>{item.credentialLabel ?? 'Credential Link'}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </span>
              ))}
          </div>

          {/* Expandable Learning Outcomes */}
          <div className="border-t border-black/8 pt-3.5 dark:border-slate-400/15">
            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={expanded}
              className="inline-flex cursor-pointer items-center gap-2 font-mono text-[0.78rem] font-bold tracking-wide text-sky-700 uppercase transition-colors hover:text-sky-900 dark:text-[#00f2fe] dark:hover:text-[#a5f3fc]"
            >
              <span>
                {expanded ? `Hide ${item.outcomesLabel}` : `View ${item.outcomesLabel} (${item.outcomes.length})`}
              </span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              />
            </button>

            {expanded && (
              <ul className="mt-3 grid grid-cols-1 gap-1.5 text-[0.86rem] text-slate-700 sm:grid-cols-2 dark:text-slate-300">
                {item.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-[#00f2fe]"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </SpotlightCard>

      {/* Animated Cyan Border Beam */}
      <span
        aria-hidden="true"
        className="js-exp-border edu-border-beam pointer-events-none absolute inset-0 z-20 rounded-[20px]"
        style={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      />
    </div>
  );
};

export const ExpertiseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useGSAP(
    () => {
      if (reducedMotion || !pinRef.current || !stageRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>('.js-exp-card');
      const borders = gsap.utils.toArray<HTMLElement>('.js-exp-border');
      const emptyPrompt = stageRef.current.querySelector<HTMLElement>('.js-exp-empty');

      if (cards.length < 3) return;

      gsap.set(cards, {
        xPercent: 100,
        yPercent: 0,
        y: 0,
        opacity: 0,
        scale: 0.94,
        pointerEvents: 'none',
        force3D: true
      });
      gsap.set(borders, { opacity: 0 });
      if (emptyPrompt) gsap.set(emptyPrompt, { opacity: 1, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: '+=270%',
          pin: true,
          scrub: 0.35,
          anticipatePin: 1
        }
      });

      // Phase 0 -> 1: Empty stage dwell, then prompt fades out as Card 1 glides right -> center
      tl.to({}, { duration: 0.14 });

      if (emptyPrompt) {
        tl.fromTo(
          emptyPrompt,
          { opacity: 1, y: 0 },
          { opacity: 0, y: -16, duration: 0.16, ease: 'sine.out', immediateRender: false },
          0.12
        );
      }

      tl.set(cards[0], { pointerEvents: 'auto' }, 0.18)
        .fromTo(
          cards[0],
          { xPercent: 100, yPercent: 0, opacity: 0, scale: 0.94 },
          { xPercent: 0, yPercent: 0, opacity: 1, scale: 1, duration: 0.44, ease: 'sine.out', force3D: true, immediateRender: false },
          0.18
        )
        .fromTo(
          borders[0],
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: 'sine.out', immediateRender: false },
          0.36
        );

      // Dwell on Card 1 in center
      tl.to({}, { duration: 0.3 });

      // Phase 1 -> 2: Card 1 glides center -> left & vanishes while Card 2 glides right -> center simultaneously
      tl.addLabel('card2')
        .set(cards[0], { pointerEvents: 'none' }, 'card2')
        .set(cards[1], { pointerEvents: 'auto' }, 'card2+=0.05')
        .fromTo(
          borders[0],
          { opacity: 1 },
          { opacity: 0, duration: 0.22, ease: 'sine.inOut', immediateRender: false },
          'card2'
        )
        .fromTo(
          cards[0],
          { xPercent: 0, yPercent: 0, opacity: 1, scale: 1 },
          { xPercent: -100, yPercent: 0, opacity: 0, scale: 0.94, duration: 0.48, ease: 'sine.inOut', force3D: true, immediateRender: false },
          'card2'
        )
        .fromTo(
          cards[1],
          { xPercent: 100, yPercent: 0, opacity: 0, scale: 0.94 },
          { xPercent: 0, yPercent: 0, opacity: 1, scale: 1, duration: 0.48, ease: 'sine.inOut', force3D: true, immediateRender: false },
          'card2+=0.03'
        )
        .fromTo(
          borders[1],
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: 'sine.out', immediateRender: false },
          'card2+=0.24'
        );

      // Dwell on Card 2 in center
      tl.to({}, { duration: 0.3 });

      // Phase 2 -> 3: Card 2 glides center -> left & vanishes while Card 3 glides right -> center simultaneously
      tl.addLabel('card3')
        .set(cards[1], { pointerEvents: 'none' }, 'card3')
        .set(cards[2], { pointerEvents: 'auto' }, 'card3+=0.05')
        .fromTo(
          borders[1],
          { opacity: 1 },
          { opacity: 0, duration: 0.22, ease: 'sine.inOut', immediateRender: false },
          'card3'
        )
        .fromTo(
          cards[1],
          { xPercent: 0, yPercent: 0, opacity: 1, scale: 1 },
          { xPercent: -100, yPercent: 0, opacity: 0, scale: 0.94, duration: 0.48, ease: 'sine.inOut', force3D: true, immediateRender: false },
          'card3'
        )
        .fromTo(
          cards[2],
          { xPercent: 100, yPercent: 0, opacity: 0, scale: 0.94 },
          { xPercent: 0, yPercent: 0, opacity: 1, scale: 1, duration: 0.48, ease: 'sine.inOut', force3D: true, immediateRender: false },
          'card3+=0.03'
        )
        .fromTo(
          borders[2],
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: 'sine.out', immediateRender: false },
          'card3+=0.24'
        );

      // Dwell on Card 3 in center before unpinning
      tl.to({}, { duration: 0.28 });

      const pinDuration = tl.duration();
      tl.fromTo(
        '.js-exp-line-fill',
        { width: '0%' },
        { width: '100%', duration: pinDuration, ease: 'none' },
        0
      ).fromTo(
        '.js-exp-star',
        { rotation: 0 },
        { rotation: 360, duration: pinDuration, ease: 'none' },
        0
      );

      // Animate line track + star in right before section pins at top
      gsap.fromTo(
        '.js-exp-line-track',
        { opacity: 0, scaleX: 0.2 },
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.38,
          ease: 'power3.out',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top 22%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Phase 4 (Unpinned): As Experiences & Training scrolls up and Skills enters, Card 3 glides center -> left simultaneously
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'bottom bottom',
          end: 'bottom 35%',
          scrub: 0.25,
          invalidateOnRefresh: true
        }
      });

      exitTl
        .set(cards[2], { pointerEvents: 'none' }, 0)
        .to(borders[2], { opacity: 0, duration: 0.35, ease: 'power2.in', immediateRender: false }, 0)
        .to(
          cards[2],
          {
            xPercent: -115,
            yPercent: 0,
            opacity: 0,
            scale: 0.94,
            duration: 1,
            ease: 'sine.inOut',
            force3D: true,
            immediateRender: false
          },
          0
        );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-x-clip border-t border-black/8 bg-white transition-colors duration-300 dark:border-slate-400/10 dark:bg-transparent"
    >
      <div
        ref={pinRef}
        className="site-container flex min-h-[82dvh] flex-col items-center pt-20 pb-8 md:pt-24 md:pb-10"
      >
        <div className="relative z-30 mx-auto mb-6 shrink-0 max-w-[960px] text-center sm:mb-8">
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 24, letterSpacing: '0.04em' }}
            whileInView={{ opacity: 1, y: 0, letterSpacing: '-0.025em' }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-hero text-[clamp(1.75rem,3.1vw,3.1rem)] leading-[1.04] font-black tracking-[-0.025em] text-[#0A0A0A] uppercase lg:whitespace-nowrap dark:text-white"
          >
            Experiences{' '}
            <span className="animate-hero-shimmer bg-gradient-to-r from-[#0A0A0A] via-[#0284c7] to-[#0A0A0A] bg-clip-text text-transparent dark:from-white dark:via-[#00f2fe] dark:to-[#a5f3fc]">
              & Training
            </span>
          </motion.h2>

          {/* Scroll-drawn glowing cyan line & rotating star matching Education */}
          <div
            aria-hidden="true"
            className="js-exp-line-track relative mx-auto mt-5 h-[2px] w-full max-w-[460px] rounded-full bg-black/10 will-change-transform dark:bg-slate-400/15"
            style={reducedMotion ? undefined : { opacity: 0 }}
          >
            <div
              className="js-exp-line-fill relative h-full rounded-full bg-gradient-to-r from-sky-600 via-[#00f2fe] to-sky-500 shadow-[0_0_14px_rgba(2,132,199,0.45)] dark:from-[#00f2fe] dark:via-[#4facfe] dark:to-[#00f2fe] dark:shadow-[0_0_16px_rgba(0,242,254,0.6)]"
              style={{ width: reducedMotion ? '100%' : '0%' }}
            >
              <div className="js-exp-star pointer-events-none absolute top-1/2 -right-3.5 z-20 -mt-3.5 flex h-7 w-7 items-center justify-center will-change-transform">
                <span className="absolute inset-0 rounded-full bg-sky-500/25 blur-sm dark:bg-[#00f2fe]/35" />
                <svg
                  viewBox="0 0 24 24"
                  className="relative h-5 w-5 text-sky-600 drop-shadow-[0_0_10px_rgba(2,132,199,0.85)] dark:text-[#00f2fe] dark:drop-shadow-[0_0_12px_rgba(0,242,254,0.95)]"
                  fill="currentColor"
                >
                  <path d="M12 1.5 14.6 9.4 22.5 12 14.6 14.6 12 22.5 9.4 14.6 1.5 12 9.4 9.4Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {reducedMotion ? (
          <div className="mx-auto grid w-full max-w-[820px] grid-cols-1 gap-6">
            {EXPERIENCES.map((item, idx) => (
              <ExperienceCard
                key={item.id}
                item={item}
                index={idx}
                expanded={Boolean(expandedMap[item.id])}
                onToggleExpand={() => toggleExpand(item.id)}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        ) : (
          <div className="flex w-full flex-1 items-center justify-center">
            <div
              ref={stageRef}
              className="relative mx-auto grid w-full max-w-[780px] place-items-center"
            >
            {/* Initial Empty Stage Cue */}
            <div className="js-exp-empty pointer-events-none col-start-1 row-start-1 flex min-h-[260px] flex-col items-center justify-center text-center">
              <p className="font-mono text-[0.8rem] font-semibold tracking-[0.2em] text-slate-500 uppercase dark:text-[#94a3b8]">
                Keep scrolling to reveal internships &amp; training
              </p>
              <span
                aria-hidden="true"
                className="mt-3 h-8 w-[1.5px] animate-pulse bg-gradient-to-b from-sky-600 to-transparent dark:from-[#00f2fe]"
              />
            </div>

            {EXPERIENCES.map((item, idx) => (
              <div
                key={item.id}
                className="js-exp-card col-start-1 row-start-1 w-full will-change-transform"
              >
                <ExperienceCard
                  item={item}
                  index={idx}
                  expanded={Boolean(expandedMap[item.id])}
                  onToggleExpand={() => toggleExpand(item.id)}
                  reducedMotion={reducedMotion}
                />
              </div>
            ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
