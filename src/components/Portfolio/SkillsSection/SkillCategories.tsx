import React from 'react';
import { motion } from 'framer-motion';
import { UNIVERSE_CATEGORIES } from './skillsData';
import type { SkillCategoryId } from './skills.types';

interface SkillCategoriesProps {
  activeCategory: SkillCategoryId;
  onSelectCategory: (category: SkillCategoryId) => void;
}

export const SkillCategories: React.FC<SkillCategoriesProps> = ({
  activeCategory,
  onSelectCategory
}) => {
  return (
    <div
      role="group"
      aria-label="Filter technologies by category"
      className="mb-6 flex flex-wrap justify-center gap-2 sm:gap-2.5"
    >
      {UNIVERSE_CATEGORIES.map((category) => {
        const isActive = activeCategory === category.id;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectCategory(category.id)}
            className={`relative cursor-pointer rounded-full border px-4 py-2 font-mono text-[0.74rem] transition-colors sm:text-[0.78rem] ${
              isActive
                ? 'border-[#0A0A0A] font-semibold text-white dark:border-[#00E5FF]/60 dark:text-[#05070B]'
                : 'border-black/12 bg-white/80 text-slate-700 hover:border-sky-600/45 hover:text-[#0A0A0A] dark:border-slate-400/20 dark:bg-[#090E18]/80 dark:text-[#929DB2] dark:hover:border-[#00E5FF]/45 dark:hover:text-[#F5F7FA]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="tech-universe-category-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 z-0 rounded-full bg-[#0A0A0A] dark:bg-gradient-to-r dark:from-[#00E5FF] dark:to-[#268BFF]"
              />
            )}
            <span className="relative z-10">{category.label}</span>
          </button>
        );
      })}
    </div>
  );
};
