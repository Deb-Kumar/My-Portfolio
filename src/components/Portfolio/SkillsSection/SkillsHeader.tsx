import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

export const SkillsHeader: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="mx-auto mb-8 max-w-[780px] text-center">
      <motion.h2
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="font-hero mb-4 text-[clamp(1.9rem,3.4vw,3.15rem)] leading-[1.06] font-black tracking-[-0.025em] text-[#0A0A0A] uppercase dark:text-[#F5F7FA]"
      >
        Explore My{' '}
        <span className="animate-hero-shimmer bg-gradient-to-r from-[#0A0A0A] via-[#0284c7] to-[#0A0A0A] bg-clip-text text-transparent dark:from-[#F5F7FA] dark:via-[#00E5FF] dark:to-[#268BFF]">
          Tech Universe
        </span>
      </motion.h2>

      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[62ch] text-[0.96rem] leading-[1.7] text-slate-600 sm:text-[1rem] dark:text-[#929DB2]"
      >
        An interactive universe of technologies powering my journey across Artificial Intelligence,
        Machine Learning, Full-Stack Development, and Mobile Engineering.
      </motion.p>
    </div>
  );
};
