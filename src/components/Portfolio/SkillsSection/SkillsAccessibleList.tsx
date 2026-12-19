import React from 'react';
import type { TechNodeItem } from './skills.types';

interface SkillsAccessibleListProps {
  items: TechNodeItem[];
  selectedTechId: string | null;
  onSelect: (tech: TechNodeItem) => void;
  title?: string;
}

export const SkillsAccessibleList: React.FC<SkillsAccessibleListProps> = ({
  items,
  selectedTechId,
  onSelect,
  title = 'Explore Technologies by Keyboard or Tap'
}) => {
  return (
    <div className="mt-6">
      <p className="mb-3 text-center font-mono text-[0.7rem] font-semibold tracking-[0.14em] text-slate-500 uppercase dark:text-[#929DB2]">
        {title}
      </p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {items.map((tech) => {
          const isSelected = selectedTechId === tech.id;
          return (
            <button
              key={tech.id}
              type="button"
              onClick={() => onSelect(tech)}
              aria-pressed={isSelected}
              className={`group flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
                isSelected
                  ? 'border-sky-600 bg-sky-500/12 shadow-sm dark:border-[#00E5FF] dark:bg-[#00E5FF]/14 dark:shadow-[0_0_16px_rgba(0,229,255,0.22)]'
                  : 'border-black/10 bg-white/80 hover:-translate-y-0.5 hover:border-sky-600/40 dark:border-slate-400/18 dark:bg-[#090E18]/75 dark:hover:border-[#00E5FF]/45'
              }`}
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-black/8 bg-slate-100/80 p-1 dark:border-slate-400/20 dark:bg-[#05070B]/80"
                dangerouslySetInnerHTML={{ __html: tech.svgMarkup }}
              />
              <span className="truncate text-[0.8rem] font-bold text-[#0A0A0A] dark:text-[#F5F7FA]">
                {tech.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
