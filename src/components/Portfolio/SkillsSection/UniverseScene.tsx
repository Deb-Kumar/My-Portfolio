import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CentralSphere } from './CentralSphere';
import { OrbitalRings } from './OrbitalRings';
import { TechnologyNode } from './TechnologyNode';
import { TECHNOLOGIES } from './skillsData';
import type { SkillCategoryId, TechNodeItem } from './skills.types';

interface UniverseSceneProps {
  isDark: boolean;
  activeCategory: SkillCategoryId;
  selectedTechId: string | null;
  focusPoint: THREE.Vector3 | null;
  resetCounter: number;
  viewportMode: 'desktop' | 'tablet' | 'mobile';
  paused: boolean;
  onSelectNode: (node: TechNodeItem, worldPosition: THREE.Vector3) => void;
}

export const UniverseScene: React.FC<UniverseSceneProps> = ({
  isDark,
  activeCategory,
  selectedTechId,
  focusPoint,
  resetCounter,
  viewportMode,
  paused,
  onSelectNode
}) => {
  const universeGroupRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, pointer } = useThree();

  const scaleFactor = viewportMode === 'mobile' ? 0.78 : viewportMode === 'tablet' ? 0.9 : 1;
  const particleCount = viewportMode === 'mobile' ? 140 : viewportMode === 'tablet' ? 240 : 400;
  const defaultCameraPos = useMemo(
    () =>
      new THREE.Vector3(
        0,
        viewportMode === 'mobile' ? 1.1 : 1.35,
        viewportMode === 'mobile' ? 10.6 : viewportMode === 'tablet' ? 9.8 : 9.4
      ),
    [viewportMode]
  );

  // On mobile with 'all' selected, keep simultaneously visible 3D nodes lighter for smooth FPS
  const visibleNodes = useMemo(() => {
    if (viewportMode === 'mobile' && activeCategory === 'all') {
      return TECHNOLOGIES.filter((_, idx) => idx % 2 === 0);
    }
    return TECHNOLOGIES;
  }, [viewportMode, activeCategory]);

  // Initial entrance animation
  useEffect(() => {
    const group = universeGroupRef.current;
    if (!group) return;
    if (paused) {
      group.scale.setScalar(1);
      return;
    }
    const tween = gsap.fromTo(
      group.scale,
      { x: 0.74, y: 0.74, z: 0.74 },
      { x: 1, y: 1, z: 1, duration: 1.05, ease: 'power3.out' }
    );
    return () => {
      tween.kill();
    };
  }, [paused]);

  // Smooth camera focus when a technology node is clicked
  useEffect(() => {
    if (!focusPoint || !controlsRef.current) return;

    const controls = controlsRef.current;
    const dir = focusPoint.clone().normalize();
    if (dir.lengthSq() < 0.001) dir.set(0, 0, 1);

    const viewDist = viewportMode === 'mobile' ? 4.4 : 3.9;
    const targetCamPos = focusPoint.clone().addScaledVector(dir, viewDist);
    targetCamPos.y += 0.35;

    const camTween = gsap.to(camera.position, {
      x: targetCamPos.x,
      y: targetCamPos.y,
      z: targetCamPos.z,
      duration: paused ? 0 : 0.9,
      ease: 'power3.out'
    });

    const targetTween = gsap.to(controls.target, {
      x: focusPoint.x,
      y: focusPoint.y,
      z: focusPoint.z,
      duration: paused ? 0 : 0.9,
      ease: 'power3.out',
      onUpdate: () => controls.update()
    });

    return () => {
      camTween.kill();
      targetTween.kill();
    };
  }, [focusPoint, camera, viewportMode, paused]);

  // Smooth reset animation back to center universe view
  useEffect(() => {
    if (resetCounter === 0 || !controlsRef.current) return;

    const controls = controlsRef.current;
    const camTween = gsap.to(camera.position, {
      x: defaultCameraPos.x,
      y: defaultCameraPos.y,
      z: defaultCameraPos.z,
      duration: paused ? 0 : 0.95,
      ease: 'power3.inOut'
    });

    const targetTween = gsap.to(controls.target, {
      x: 0,
      y: 0,
      z: 0,
      duration: paused ? 0 : 0.95,
      ease: 'power3.inOut',
      onUpdate: () => controls.update()
    });

    return () => {
      camTween.kill();
      targetTween.kill();
    };
  }, [resetCounter, camera, defaultCameraPos, paused]);

  // Subtle mouse-driven parallax on the universe container
  useFrame(() => {
    const group = universeGroupRef.current;
    if (!group || paused || selectedTechId) return;

    const targetRotY = pointer.x * 0.14;
    const targetRotX = -pointer.y * 0.09;
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 0.04);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 0.04);
  });

  return (
    <>
      {/* Atmospheric Lighting */}
      <ambientLight intensity={isDark ? 0.55 : 0.9} />
      <pointLight
        position={[0, 0, 0]}
        intensity={isDark ? 3.2 : 1.6}
        distance={14}
        color={isDark ? '#00E5FF' : '#0284c7'}
      />
      <pointLight
        position={[6, 5, 6]}
        intensity={isDark ? 1.8 : 1.4}
        color={isDark ? '#268BFF' : '#ffffff'}
      />
      <pointLight
        position={[-6, -4, -5]}
        intensity={isDark ? 1.2 : 0.8}
        color="#00E5FF"
      />

      <group ref={universeGroupRef}>
        <CentralSphere isDark={isDark} scaleFactor={scaleFactor} paused={paused} />
        <OrbitalRings
          isDark={isDark}
          scaleFactor={scaleFactor}
          particleCount={particleCount}
          paused={paused}
        />

        {visibleNodes.map((node) => {
          const isMatched = activeCategory === 'all' || node.categoryId === activeCategory;
          return (
            <TechnologyNode
              key={node.id}
              node={node}
              isDark={isDark}
              scaleFactor={scaleFactor}
              isMatched={isMatched}
              isSelected={selectedTechId === node.id}
              hasSelection={selectedTechId !== null}
              paused={paused}
              onSelect={onSelectNode}
            />
          );
        })}
      </group>

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.68}
        zoomSpeed={0.75}
        minDistance={4.8}
        maxDistance={15.5}
        autoRotate={!paused && selectedTechId === null}
        autoRotateSpeed={0.42}
      />
    </>
  );
};
