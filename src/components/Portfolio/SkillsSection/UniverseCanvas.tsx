import React from 'react';
import { Canvas } from '@react-three/fiber';
import type * as THREE from 'three';
import { UniverseScene } from './UniverseScene';
import type { SkillCategoryId, TechNodeItem } from './skills.types';

export interface UniverseCanvasProps {
  isDark: boolean;
  activeCategory: SkillCategoryId;
  selectedTechId: string | null;
  focusPoint: THREE.Vector3 | null;
  resetCounter: number;
  viewportMode: 'desktop' | 'tablet' | 'mobile';
  paused: boolean;
  onSelectNode: (node: TechNodeItem, worldPosition: THREE.Vector3) => void;
}

const UniverseCanvas: React.FC<UniverseCanvasProps> = ({
  isDark,
  activeCategory,
  selectedTechId,
  focusPoint,
  resetCounter,
  viewportMode,
  paused,
  onSelectNode
}) => {
  const initialZ = viewportMode === 'mobile' ? 10.6 : viewportMode === 'tablet' ? 9.8 : 9.4;
  const initialY = viewportMode === 'mobile' ? 1.1 : 1.35;

  return (
    <Canvas
      dpr={viewportMode === 'mobile' ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, initialY, initialZ], fov: 46, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full touch-pan-y"
    >
      <UniverseScene
        isDark={isDark}
        activeCategory={activeCategory}
        selectedTechId={selectedTechId}
        focusPoint={focusPoint}
        resetCounter={resetCounter}
        viewportMode={viewportMode}
        paused={paused}
        onSelectNode={onSelectNode}
      />
    </Canvas>
  );
};

export default UniverseCanvas;
