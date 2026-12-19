import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import dkLogo from '../../assets/dk-logo.png';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        '.js-footer-wordmark',
        { y: 36, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 92%',
            end: 'bottom bottom',
            scrub: 0.6
          }
        }
      );
    },
    { scope: footerRef, dependencies: [reducedMotion] }
  );

  return (
    <footer
      ref={footerRef}
      className="overflow-hidden border-t border-black/10 bg-gradient-to-b from-[#f3f5f4] to-[#e6e9e8] pt-20 pb-10 transition-colors duration-300 dark:border-slate-400/12 dark:from-[#04060a] dark:to-black"
    >
      <div className="site-container">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <img
            src={dkLogo}
            alt=""
            aria-hidden="true"
            className="h-7 w-auto shrink-0 object-contain drop-shadow-[0_1px_2px_rgba(10,10,10,0.12)] dark:drop-shadow-[0_0_10px_rgba(0,242,254,0.22)]"
          />

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white/70 px-4 py-2 font-mono text-[0.76rem] text-[#0A0A0A] no-underline transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-400/20 dark:bg-transparent dark:text-slate-300 dark:hover:border-[#00f2fe] dark:hover:text-white"
          >
            <ArrowUp size={13} aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </div>

        <div
          aria-hidden="true"
          className="js-footer-wordmark my-2 mb-10 select-none bg-gradient-to-b from-[#0A0A0A]/85 to-slate-400/25 bg-clip-text text-center font-heading text-[clamp(3rem,12.5vw,9.2rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-transparent dark:from-white/95 dark:to-slate-400/20"
        >
          {PROFILE.name}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5 text-[0.82rem] text-slate-600 dark:border-slate-400/12 dark:text-[#8892b0]">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.name}).
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-slate-700 no-underline transition-colors hover:text-sky-700 dark:text-slate-300 dark:hover:text-[#00f2fe]"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-slate-700 no-underline transition-colors hover:text-sky-700 dark:text-slate-300 dark:hover:text-[#00f2fe]"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
