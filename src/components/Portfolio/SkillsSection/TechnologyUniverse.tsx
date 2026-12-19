import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ListFilter, MousePointerClick, RotateCcw } from 'lucide-react';
import type * as THREE from 'three';
import { TECHNOLOGIES } from './skillsData';
import type { SkillCategoryId, TechNodeItem } from './skills.types';
import { TechnologyDetails } from './TechnologyDetails';
import { SkillsAccessibleList } from './SkillsAccessibleList';

const UniverseCanvas = lazy(() => import('./UniverseCanvas'));

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function getViewportMode(width: number): 'desktop' | 'tablet' | 'mobile' {
  if (width < 640) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

interface TechnologyUniverseProps {
  isDark: boolean;
  reducedMotion: boolean;
  activeCategory: SkillCategoryId;
  selectedTech: TechNodeItem | null;
  focusPoint: THREE.Vector3 | null;
  resetCounter: number;
  onSelectNode: (node: TechNodeItem, worldPosition: THREE.Vector3) => void;
  onSelectFromList: (node: TechNodeItem) => void;
  onCloseDetails: () => void;
  onResetCamera: () => void;
}

export const TechnologyUniverse: React.FC<TechnologyUniverseProps> = ({
  isDark,
  reducedMotion,
  activeCategory,
  selectedTech,
  focusPoint,
  resetCounter,
  onSelectNode,
  onSelectFromList,
  onCloseDetails,
  onResetCamera
}) => {
  const [webglAvailable] = useState<boolean>(() => detectWebGLSupport());
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>(() =>
    typeof window === 'undefined' ? 'desktop' : getViewportMode(window.innerWidth)
  );
  const [tabHidden, setTabHidden] = useState<boolean>(() =>
    typeof document === 'undefined' ? false : document.hidden
  );
  const [showAccessibleList, setShowAccessibleList] = useState(false);

  useEffect(() => {
    const handleResize = () => setViewportMode(getViewportMode(window.innerWidth));
    const handleVisibility = () => setTabHidden(document.hidden);

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const filteredTechnologies =
    activeCategory === 'all'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((tech) => tech.categoryId === activeCategory);

  const paused = reducedMotion || tabHidden;

  return (
    <div>
      {webglAvailable ? (
        <div className="relative h-[470px] w-full overflow-hidden rounded-[24px] border border-black/10 bg-gradient-to-b from-[#eef2f6] via-[#f8fafc] to-[#e6ecf4] shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition-colors duration-300 sm:h-[560px] lg:h-[640px] dark:border-[#00E5FF]/20 dark:bg-gradient-to-b dark:from-[#05070B] dark:via-[#090E18] dark:to-[#05070B] dark:shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(0,229,255,0.08)]">
          {/* Subtle Ambient Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(2,132,199,0.1),transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(0,229,255,0.1),transparent_72%)]"
          />

          {/* Top-Right HUD */}
          <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-end gap-2 sm:inset-x-6 sm:top-5">
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={onResetCamera}
                aria-label="Reset camera view"
                title="Reset camera view"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/12 bg-white/85 px-3 py-1 font-mono text-[0.66rem] font-semibold text-[#0A0A0A] backdrop-blur-md transition-colors hover:border-sky-600 hover:text-sky-700 sm:text-[0.7rem] dark:border-slate-400/25 dark:bg-[#090E18]/85 dark:text-[#F5F7FA] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF]"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAccessibleList((prev) => !prev)}
                aria-expanded={showAccessibleList}
                aria-label="Toggle accessible technology list"
                title="Toggle technology list"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/12 bg-white/85 px-3 py-1 font-mono text-[0.66rem] font-semibold text-[#0A0A0A] backdrop-blur-md transition-colors hover:border-sky-600 hover:text-sky-700 sm:text-[0.7rem] dark:border-slate-400/25 dark:bg-[#090E18]/85 dark:text-[#F5F7FA] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF]"
              >
                <ListFilter size={12} aria-hidden="true" />
                <span className="hidden sm:inline">{showAccessibleList ? 'Hide List' : 'Index'}</span>
              </button>
            </div>
          </div>

          {/* 3D WebGL Canvas (Lazy-Loaded) */}
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center font-mono text-[0.78rem] tracking-[0.16em] text-slate-500 uppercase dark:text-[#929DB2]">
                Initializing 3D Tech Universe...
              </div>
            }
          >
            <UniverseCanvas
              isDark={isDark}
              activeCategory={activeCategory}
              selectedTechId={selectedTech?.id ?? null}
              focusPoint={focusPoint}
              resetCounter={resetCounter}
              viewportMode={viewportMode}
              paused={paused}
              onSelectNode={onSelectNode}
            />
          </Suspense>

          {/* Bottom-Right HUD */}
          <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-end sm:inset-x-6 sm:bottom-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] font-medium tracking-[0.14em] text-slate-500 uppercase sm:text-[0.7rem] dark:text-[#929DB2]">
              <MousePointerClick
                size={12}
                className="text-sky-600 dark:text-[#00E5FF]"
                aria-hidden="true"
              />
              <span>SELECT A NODE TO DISCOVER</span>
            </span>
          </div>

          {/* Technology Information Panel */}
          <TechnologyDetails selectedTech={selectedTech} onClose={onCloseDetails} />
        </div>
      ) : (
        <div className="relative rounded-[24px] border border-black/10 bg-white/85 p-6 dark:border-[#00E5FF]/20 dark:bg-[#090E18]/85">
          <p className="mb-4 text-center font-mono text-[0.76rem] text-slate-600 dark:text-[#929DB2]">
            WebGL is unavailable in this browser — showing interactive technology index.
          </p>
          <SkillsAccessibleList
            items={filteredTechnologies}
            selectedTechId={selectedTech?.id ?? null}
            onSelect={onSelectFromList}
            title={`${filteredTechnologies.length} Technologies`}
          />
          <TechnologyDetails selectedTech={selectedTech} onClose={onCloseDetails} />
        </div>
      )}

      {/* Accessible Index (on-demand via Index button) */}
      {showAccessibleList && webglAvailable && (
        <SkillsAccessibleList
          items={filteredTechnologies}
          selectedTechId={selectedTech?.id ?? null}
          onSelect={onSelectFromList}
        />
      )}
    </div>
  );
};
