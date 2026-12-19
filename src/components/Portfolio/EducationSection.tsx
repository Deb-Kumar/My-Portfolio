import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, GraduationCap, MapPin, School } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SpotlightCard } from '../ui/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

const EDUCATION_ICONS = [GraduationCap, BookOpen, Award, School];
const MILESTONE_LABELS = ['MCA', 'BCA', 'Class XII', 'Class X'];

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !pinRef.current || !viewportRef.current || !timelineRef.current) return;

      const rows = gsap.utils.toArray<HTMLElement>('.js-edu-row');
      const borders = gsap.utils.toArray<HTMLElement>('.js-edu-border');
      const nodes = gsap.utils.toArray<HTMLElement>('.js-edu-node');
      const ticks = gsap.utils.toArray<HTMLElement>('.js-edu-tick');
      const milestones = gsap.utils.toArray<HTMLElement>('.js-edu-milestone');
      const emptyStage = viewportRef.current.querySelector<HTMLElement>('.js-edu-empty');

      if (rows.length === 0) return;

      gsap.set('.js-edu-line-track', { opacity: 0 });
      gsap.set('.js-edu-line-fill', { height: '0%' });
      gsap.set('.js-edu-star', { rotation: 0 });
      gsap.set(timelineRef.current, { y: 0, force3D: true });
      gsap.set(nodes, { scale: 0, opacity: 0 });
      gsap.set(ticks, { scaleX: 0, opacity: 0 });
      gsap.set(borders, { opacity: 0 });
      gsap.set(milestones, { opacity: 0.45, scale: 0.96 });
      if (emptyStage) gsap.set(emptyStage, { opacity: 1, y: 0 });

      rows.forEach((row) => {
        const isLeft = row.dataset.side === 'left';
        const card = row.querySelector<HTMLElement>('.js-edu-card');
        if (card) {
          gsap.set(card, {
            x: isLeft ? -64 : 64,
            y: 16,
            scale: 0.94,
            opacity: 0,
            force3D: true
          });
        }
      });

      const getPanDistance = () => {
        if (!timelineRef.current || !viewportRef.current) return 0;
        return Math.max(0, timelineRef.current.scrollHeight - viewportRef.current.clientHeight + 24);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      // Zero dead-scroll delay: empty cue fades & center line + Card 1 start immediately on first scroll tick
      if (emptyStage) {
        tl.to(emptyStage, { opacity: 0, y: -14, duration: 0.16, ease: 'sine.out' }, 0);
      }
      tl.to('.js-edu-line-track', { opacity: 1, duration: 0.14, ease: 'sine.out' }, 0);

      // Phases 1 -> 4: Draw middle line + star and reveal cards one by one (left / right)
      const stepDuration = 0.55;
      const startOffset = 0.02;

      rows.forEach((row, idx) => {
        const at = startOffset + idx * stepDuration;
        const node = row.querySelector<HTMLElement>('.js-edu-node');
        const tick = row.querySelector<HTMLElement>('.js-edu-tick');
        const card = row.querySelector<HTMLElement>('.js-edu-card');
        const border = row.querySelector<HTMLElement>('.js-edu-border');
        const milestone = milestones[idx];
        const linePct = `${Math.round(((idx + 1) / rows.length) * 100)}%`;

        tl.to(
          '.js-edu-line-fill',
          { height: linePct, duration: stepDuration * 0.85, ease: 'sine.inOut' },
          at
        );

        if (milestone) {
          tl.to(
            milestone,
            {
              opacity: 1,
              scale: 1.04,
              borderColor: 'rgba(0, 242, 254, 0.55)',
              color: '#00f2fe',
              backgroundColor: 'rgba(0, 242, 254, 0.12)',
              duration: 0.24,
              ease: 'power2.out'
            },
            at + 0.04
          );
        }

        if (node) {
          tl.to(node, { scale: 1, opacity: 1, duration: 0.22, ease: 'back.out(2)' }, at + 0.06);
        }

        if (tick) {
          tl.to(tick, { scaleX: 1, opacity: 1, duration: 0.24, ease: 'power2.out' }, at + 0.12);
        }

        if (card) {
          tl.to(
            card,
            { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.42, ease: 'power3.out', force3D: true },
            at + 0.14
          );
        }

        if (border) {
          tl.to(border, { opacity: 1, duration: 0.28, ease: 'sine.out' }, at + 0.28);
        }
      });

      // Rotate star smoothly across all 4 card reveals
      const cardsEndTime = startOffset + rows.length * stepDuration;
      tl.to(
        '.js-edu-star',
        { rotation: 360, duration: cardsEndTime - startOffset, ease: 'none' },
        startOffset
      );

      // Smoothly pan inner timeline upward during rows 2 -> 4 so 12th & 10th fit cleanly below frozen EDUCATION
      const panStart = startOffset + stepDuration * 1.1;
      tl.to(
        timelineRef.current,
        {
          y: () => -getPanDistance(),
          duration: cardsEndTime - panStart,
          ease: 'sine.inOut',
          force3D: true
        },
        panStart
      );

      // Brief settle on last card before unpinning to Experiences & Training
      tl.to({}, { duration: 0.28 });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="relative overflow-x-clip border-t border-black/8 bg-gradient-to-b from-[#f3f5f4] to-[#eaecec] transition-colors duration-300 dark:border-slate-400/10 dark:bg-transparent dark:from-[#0a0e17]/75 dark:to-[#04060a]/95"
    >
      <div
        ref={pinRef}
        className={`site-container relative flex flex-col pt-20 pb-8 md:pt-24 md:pb-10 ${
          reducedMotion ? '' : 'h-dvh overflow-hidden'
        }`}
      >
        {/* Ambient Studio Radial Glow + Subtle Grid Backdrop */}
        <div
          aria-hidden="true"
          className="hero-backdrop-grid pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_42%,rgba(2,132,199,0.08),transparent_72%)] dark:bg-[radial-gradient(ellipse_62%_46%_at_50%_42%,rgba(0,242,254,0.09),transparent_72%)]"
        />

        <div className="relative z-30 mx-auto mb-5 shrink-0 max-w-[760px] text-center sm:mb-7">
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 24, letterSpacing: '0.04em' }}
            whileInView={{ opacity: 1, y: 0, letterSpacing: '-0.025em' }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-hero text-[clamp(2.05rem,3.6vw,3.75rem)] leading-[1.04] font-black tracking-[-0.025em] uppercase"
          >
            <span className="animate-hero-shimmer bg-gradient-to-r from-[#0A0A0A] via-[#0284c7] to-[#0A0A0A] bg-clip-text text-transparent dark:from-white dark:via-[#00f2fe] dark:to-[#a5f3fc]">
              Education
            </span>
          </motion.h2>

          {/* Academic Milestone Tracker Strip */}
          <div
            aria-hidden="true"
            className="mt-4 inline-flex flex-wrap items-center justify-center gap-2"
          >
            {MILESTONE_LABELS.map((label) => (
              <span
                key={label}
                className="js-edu-milestone rounded-full border border-black/10 bg-black/4 px-3 py-1 font-mono text-[0.7rem] font-bold tracking-wider text-slate-600 uppercase dark:border-slate-400/20 dark:bg-white/5 dark:text-slate-300"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div
          ref={viewportRef}
          className={`relative z-10 w-full ${reducedMotion ? '' : 'min-h-0 flex-1 overflow-hidden pt-2'}`}
        >
          {/* Arrival Empty State: Glowing Star + Subtle Center Rail + Scroll Cue */}
          {!reducedMotion && (
            <div className="js-edu-empty pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
              <div className="relative mb-4 flex h-8 w-8 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-sky-500/25 dark:bg-[#00f2fe]/30" />
                <svg
                  viewBox="0 0 24 24"
                  className="relative h-5 w-5 text-sky-600 drop-shadow-[0_0_10px_rgba(2,132,199,0.85)] dark:text-[#00f2fe] dark:drop-shadow-[0_0_12px_rgba(0,242,254,0.95)]"
                  fill="currentColor"
                >
                  <path d="M12 1.5 14.6 9.4 22.5 12 14.6 14.6 12 22.5 9.4 14.6 1.5 12 9.4 9.4Z" />
                </svg>
              </div>
              <p className="font-mono text-[0.78rem] font-semibold tracking-[0.2em] text-slate-500 uppercase dark:text-[#94a3b8]">
                Scroll to trace academic journey
              </p>
              <span
                aria-hidden="true"
                className="mt-3 h-10 w-[1.5px] animate-pulse bg-gradient-to-b from-sky-600 to-transparent dark:from-[#00f2fe]"
              />
            </div>
          )}
          <div ref={timelineRef} className="relative w-full pb-6 will-change-transform">
            {/* Base track + scroll-drawn center spine (left-rail on mobile, centered on md+) */}
            <div
              aria-hidden="true"
              className="js-edu-line-track absolute top-3 bottom-3 left-4 w-[2px] rounded-full bg-black/10 md:left-1/2 md:-translate-x-1/2 dark:bg-slate-400/15"
            >
            <div
              className="js-edu-line-fill relative w-full rounded-full bg-gradient-to-b from-sky-600 via-[#00f2fe] to-sky-500 shadow-[0_0_14px_rgba(2,132,199,0.45)] dark:from-[#00f2fe] dark:via-[#4facfe] dark:to-[#00f2fe] dark:shadow-[0_0_16px_rgba(0,242,254,0.6)]"
              style={{ height: reducedMotion ? '100%' : '0%' }}
            >
              <div className="js-edu-star pointer-events-none absolute -bottom-3.5 left-1/2 z-20 -ml-3.5 flex h-7 w-7 items-center justify-center will-change-transform">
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

          <div className="flex flex-col gap-10 md:gap-12">
            {EDUCATION_TIMELINE.map((item, idx) => {
              const Icon = EDUCATION_ICONS[idx % EDUCATION_ICONS.length];
              const isLeft = idx % 2 === 0;
              const isPursuing = item.status === 'Pursuing';

              const cardNode = (
                <div className="js-edu-card relative rounded-[20px] will-change-transform">
                  <SpotlightCard as="article" className="p-6">
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-semibold text-sky-700 dark:text-[#00f2fe]">
                      <Icon size={15} className="text-sky-600 dark:text-[#4facfe]" aria-hidden="true" />
                      <span>{item.badge}</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold ${
                        isPursuing
                          ? 'border-emerald-600/30 bg-emerald-500/12 text-emerald-700 dark:border-[#00f2fe]/40 dark:bg-[#00f2fe]/12 dark:text-[#00f2fe]'
                          : 'border-black/10 bg-black/4 text-slate-600 dark:border-slate-400/20 dark:bg-white/6 dark:text-slate-300'
                      }`}
                    >
                      {isPursuing && (
                        <span
                          aria-hidden="true"
                          className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-[#00f2fe]"
                        />
                      )}
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <h3 className="mb-1.5 text-[1.12rem] font-bold text-[#0A0A0A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-[0.86rem] font-medium text-sky-700 dark:font-normal dark:text-[#4facfe]">
                    {item.organization}
                  </p>
                  {item.location ? (
                    <p className="mt-1 mb-3 inline-flex items-center gap-1.5 font-mono text-[0.74rem] text-slate-600 dark:text-slate-400">
                      <MapPin size={12} className="shrink-0 text-sky-600 dark:text-[#00f2fe]" aria-hidden="true" />
                      <span>{item.location}</span>
                    </p>
                  ) : (
                    <div className="mb-3" />
                  )}
                  <p className="text-[0.88rem] leading-[1.65] text-slate-600 dark:text-[#8892b0]">
                    {item.detail}
                  </p>
                  </SpotlightCard>
                  <span
                    aria-hidden="true"
                    className="js-edu-border edu-border-beam pointer-events-none absolute inset-0 z-20 rounded-[20px]"
                    style={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  />
                </div>
              );

              return (
                <div
                  key={item.title}
                  data-side={isLeft ? 'left' : 'right'}
                  className="js-edu-row relative grid grid-cols-1 items-center pl-11 md:grid-cols-2 md:pl-0"
                >
                  {/* Center node dot + desktop horizontal connector tick */}
                  <div
                    aria-hidden="true"
                    className="js-edu-node absolute top-1/2 left-4 z-10 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                        isPursuing
                          ? 'border-sky-600 bg-white shadow-[0_0_14px_rgba(2,132,199,0.55)] dark:border-[#00f2fe] dark:bg-[#04060a] dark:shadow-[0_0_16px_rgba(0,242,254,0.85)]'
                          : 'border-sky-600 bg-sky-600 dark:border-[#00f2fe] dark:bg-[#00f2fe]'
                      }`}
                    >
                      {isPursuing && (
                        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-sky-600 dark:bg-[#00f2fe]" />
                      )}
                    </span>
                  </div>

                  {/* Horizontal branch tick connecting center line to card */}
                  <div
                    aria-hidden="true"
                    className={`js-edu-tick pointer-events-none absolute top-1/2 hidden h-[2px] w-7 -translate-y-1/2 md:block ${
                      isLeft
                        ? 'right-1/2 mr-2 origin-right bg-gradient-to-l from-sky-600/60 to-transparent dark:from-[#00f2fe]/60'
                        : 'left-1/2 ml-2 origin-left bg-gradient-to-r from-sky-600/60 to-transparent dark:from-[#00f2fe]/60'
                    }`}
                  />

                  {isLeft ? (
                    <>
                      <div className="md:pr-9">{cardNode}</div>
                      <div className="hidden md:block" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <div className="hidden md:block" aria-hidden="true" />
                      <div className="md:pl-9">{cardNode}</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
