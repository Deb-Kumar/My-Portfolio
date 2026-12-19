import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import type { TechNodeItem } from './skills.types';

interface TechnologyDetailsProps {
  selectedTech: TechNodeItem | null;
  onClose: () => void;
}

export const TechnologyDetails: React.FC<TechnologyDetailsProps> = ({
  selectedTech,
  onClose
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedTech) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      // Ignore clicks inside the panel or on the 3D canvas itself (node selection handles that)
      if (panelRef.current?.contains(target) || target.tagName === 'CANVAS') return;
      onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [selectedTech, onClose]);

  return (
    <AnimatePresence>
      {selectedTech && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-label={`${selectedTech.name} technology details`}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto absolute right-4 bottom-12 left-4 z-30 mx-auto max-w-[390px] overflow-hidden rounded-2xl border border-black/12 bg-white/92 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.16)] backdrop-blur-xl sm:right-6 sm:bottom-14 sm:left-auto sm:w-[370px] dark:border-[#00E5FF]/35 dark:bg-[#090E18]/92 dark:shadow-[0_22px_60px_rgba(0,0,0,0.75),0_0_28px_rgba(0,229,255,0.16)]"
        >
          {/* Subtle top accent gradient line */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-500 via-[#00E5FF] to-[#268BFF]"
          />

          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-slate-100/90 p-2 dark:border-[#00E5FF]/25 dark:bg-[#05070B]/85"
                dangerouslySetInnerHTML={{ __html: selectedTech.svgMarkup }}
              />
              <div>
                <p className="font-mono text-[0.68rem] font-semibold tracking-[0.14em] text-sky-700 uppercase dark:text-[#00E5FF]">
                  {selectedTech.categoryLabel}
                </p>
                <h3 className="font-hero text-[1.12rem] font-black tracking-tight text-[#0A0A0A] dark:text-[#F5F7FA]">
                  {selectedTech.name}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close technology details"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-black/4 text-slate-600 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-slate-400/20 dark:bg-white/6 dark:text-[#929DB2] dark:hover:border-[#00E5FF] dark:hover:text-[#F5F7FA]"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3.5 text-[0.88rem] leading-[1.65] text-slate-700 dark:text-[#929DB2]">
            {selectedTech.description}
          </p>

          {selectedTech.proficiency && (
            <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-3 dark:border-slate-400/15">
              <span className="font-mono text-[0.7rem] font-medium tracking-wider text-slate-500 uppercase dark:text-[#929DB2]">
                Focus Area
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-600/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold text-sky-800 dark:border-[#00E5FF]/35 dark:bg-[#00E5FF]/12 dark:text-[#00E5FF]">
                <Sparkles size={11} aria-hidden="true" />
                {selectedTech.proficiency}
              </span>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
