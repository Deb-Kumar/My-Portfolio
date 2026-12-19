import React, { useCallback, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../../hooks/useTheme';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SkillsHeader } from './SkillsHeader';
import { SkillCategories } from './SkillCategories';
import { TechnologyUniverse } from './TechnologyUniverse';
import type { SkillCategoryId, TechNodeItem } from './skills.types';

export const SkillsSection: React.FC = () => {
  const { isDark } = useTheme();
  const reducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const [selectedTech, setSelectedTech] = useState<TechNodeItem | null>(null);
  const [focusPoint, setFocusPoint] = useState<THREE.Vector3 | null>(null);
  const [resetCounter, setResetCounter] = useState(0);

  const handleSelectCategory = useCallback(
    (category: SkillCategoryId) => {
      setActiveCategory(category);
      if (selectedTech && category !== 'all' && selectedTech.categoryId !== category) {
        setSelectedTech(null);
        setFocusPoint(null);
        setResetCounter((c) => c + 1);
      }
    },
    [selectedTech]
  );

  const handleSelectNode = useCallback((node: TechNodeItem, worldPosition: THREE.Vector3) => {
    setSelectedTech(node);
    setFocusPoint(worldPosition.clone());
  }, []);

  const handleSelectFromList = useCallback((node: TechNodeItem) => {
    setSelectedTech(node);
    setFocusPoint(new THREE.Vector3(...node.orbital.position));
  }, []);

  const handleCloseDetails = useCallback(() => {
    setSelectedTech(null);
    setFocusPoint(null);
  }, []);

  const handleResetCamera = useCallback(() => {
    setSelectedTech(null);
    setFocusPoint(null);
    setResetCounter((c) => c + 1);
  }, []);

  return (
    <section
      id="skills"
      className="relative overflow-x-clip border-t border-black/8 bg-gradient-to-b from-[#f3f5f4] to-[#eaecec] pt-14 pb-16 transition-colors duration-300 md:pt-20 md:pb-24 dark:border-slate-400/10 dark:from-[#05070B] dark:to-[#090E18]"
    >
      <div className="site-container">
        <SkillsHeader />
        <SkillCategories
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />
        <TechnologyUniverse
          isDark={isDark}
          reducedMotion={reducedMotion}
          activeCategory={activeCategory}
          selectedTech={selectedTech}
          focusPoint={focusPoint}
          resetCounter={resetCounter}
          onSelectNode={handleSelectNode}
          onSelectFromList={handleSelectFromList}
          onCloseDetails={handleCloseDetails}
          onResetCamera={handleResetCamera}
        />
      </div>
    </section>
  );
};
