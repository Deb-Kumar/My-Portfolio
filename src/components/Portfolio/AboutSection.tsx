import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { SOCIAL_LINKS } from '../../data/socialLinks';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SpotlightCard } from '../ui/SpotlightCard';
import aboutPortrait from '../../assets/about-portrait.jpg';

const renderInteractiveWords = (text: string) =>
  text.split(/(\s+)/).map((part, idx) =>
    /^\s+$/.test(part) ? (
      part
    ) : (
      <span
        key={idx}
        className="transition-colors duration-150 hover:text-sky-600 dark:hover:text-[#00f2fe]"
      >
        {part}
      </span>
    )
  );

export const AboutSection: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-x-clip border-t border-black/8 bg-[#f3f5f4] py-14 transition-colors duration-300 md:py-16 dark:border-slate-400/10 dark:bg-transparent"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[430px_1fr] xl:grid-cols-[460px_1fr]">
          {/* Interactive 3D Flip Portrait / Social Links Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -48, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto aspect-square w-full max-w-[440px] [perspective:1200px] lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[380px] lg:max-w-none"
          >
            <motion.div
              initial={false}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1]
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-full w-full"
            >
              {/* Front Face: Portrait Photo */}
              <div
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                className={`absolute inset-0 ${isFlipped ? 'pointer-events-none' : 'pointer-events-auto'}`}
              >
                <SpotlightCard className="h-full p-0">
                  <button
                    type="button"
                    onClick={() => setIsFlipped(true)}
                    aria-label="Flip portrait card to view social media links"
                    className="group relative block h-full w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 text-left focus-visible:outline-none"
                  >
                    <img
                      src={aboutPortrait}
                      alt={`${PROFILE.fullName} portrait`}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </button>
                </SpotlightCard>
                <span
                  aria-hidden="true"
                  className="edu-border-beam pointer-events-none absolute inset-0 z-20 rounded-[20px]"
                />
              </div>

              {/* Back Face: 6 Social Media Links */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
                className={`absolute inset-0 ${isFlipped ? 'pointer-events-auto' : 'pointer-events-none'}`}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[0.72rem] font-semibold tracking-[0.14em] text-sky-700 uppercase dark:text-[#00f2fe]">
                        Connect With Me
                      </p>
                      <h3 className="font-hero mt-1 text-[1.25rem] font-black tracking-tight text-[#0A0A0A] uppercase dark:text-white">
                        {PROFILE.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsFlipped(false)}
                      aria-label="Flip back to portrait photo"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-black/5 px-3 py-1.5 font-mono text-[0.72rem] font-semibold text-[#0A0A0A] transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-400/25 dark:bg-white/8 dark:text-slate-200 dark:hover:border-[#00f2fe] dark:hover:text-[#00f2fe]"
                    >
                      <RotateCcw size={12} aria-hidden="true" />
                      <span>Photo</span>
                    </button>
                  </div>

                  <div className="my-4 grid grid-cols-2 gap-3">
                    {SOCIAL_LINKS.map((item) => (
                      <a
                        key={item.id}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noreferrer' : undefined}
                        aria-label={item.label}
                        className="group flex items-center gap-3 rounded-2xl border border-black/10 bg-white/75 px-4 py-3.5 text-[0.9rem] font-bold text-[#0A0A0A] no-underline shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-sky-500 hover:bg-gradient-to-br hover:from-[#00f2fe] hover:to-[#0284c7] hover:text-white hover:shadow-[0_10px_22px_rgba(0,242,254,0.35)] dark:border-slate-400/20 dark:bg-white/6 dark:text-white dark:hover:border-[#00f2fe] dark:hover:from-[#00f2fe] dark:hover:to-[#4facfe] dark:hover:text-[#04060a] dark:hover:shadow-[0_0_24px_rgba(0,242,254,0.55)]"
                      >
                        <span className="inline-flex shrink-0 transition-transform duration-300 group-hover:scale-115">
                          {item.icon}
                        </span>
                        <span className="truncate">{item.name}</span>
                      </a>
                    ))}
                  </div>

                  <p className="text-center font-mono text-[0.72rem] text-slate-500 dark:text-slate-400">
                    Tap any platform to connect or click Photo to flip back
                  </p>
                </SpotlightCard>
                <span
                  aria-hidden="true"
                  className="edu-border-beam pointer-events-none absolute inset-0 z-20 rounded-[20px]"
                />
              </div>
            </motion.div>
          </motion.div>

          <div className="flex flex-col justify-center">
            <div>
              <motion.h2
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-hero mb-4 whitespace-nowrap text-[clamp(1.12rem,4.95vw,2.6rem)] leading-[1.04] font-black tracking-[-0.025em] text-[#0A0A0A] uppercase lg:text-[clamp(1.95rem,3.3vw,3.75rem)] dark:text-white"
              >
                Hi, I&apos;m{' '}
                <span className="animate-hero-shimmer bg-gradient-to-r from-[#0A0A0A] via-[#0284c7] to-[#0A0A0A] bg-clip-text text-transparent dark:from-white dark:via-[#00f2fe] dark:to-[#a5f3fc]">
                  {PROFILE.fullName}
                </span>{' '}
                <motion.span
                  aria-hidden="true"
                  className="inline-block origin-[70%_70%]"
                  animate={reducedMotion ? undefined : { rotate: [0, 14, -8, 14, 0] }}
                  transition={{ repeat: Infinity, repeatDelay: 2.8, duration: 1.2, ease: 'easeInOut' }}
                >
                  👋
                </motion.span>
              </motion.h2>
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, x: 48, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-[20px]"
              >
                <SpotlightCard className="p-5 sm:p-6">
                  <div className="space-y-3 text-[0.94rem] leading-[1.65] font-bold text-[#0A0A0A] sm:text-[0.98rem] dark:text-white">
                    {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                      <motion.p
                        key={idx}
                        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.45,
                          delay: reducedMotion ? 0 : 0.14 + idx * 0.08,
                          ease: [0.16, 1, 0.3, 1]
                        }}
                      >
                        {renderInteractiveWords(paragraph)}
                      </motion.p>
                    ))}
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.5,
                        delay: reducedMotion ? 0 : 0.46,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      className="relative rounded-xl"
                    >
                      <p className="rounded-xl border border-black/10 bg-sky-500/8 px-4 py-3 font-bold text-[#0A0A0A] dark:border-white/12 dark:bg-[#00f2fe]/10 dark:text-white">
                        <span className="font-mono text-[0.94rem] font-black tracking-wide text-sky-700 uppercase dark:text-[#00f2fe]">
                          My philosophy:{' '}
                        </span>
                        {renderInteractiveWords(PROFILE.aboutPhilosophy)}
                      </p>
                      <span
                        aria-hidden="true"
                        className="philosophy-border-glow pointer-events-none absolute inset-0 z-10 rounded-xl"
                      />
                    </motion.div>
                  </div>
                </SpotlightCard>
                <span
                  aria-hidden="true"
                  className="edu-border-beam pointer-events-none absolute inset-0 z-20 rounded-[20px]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
