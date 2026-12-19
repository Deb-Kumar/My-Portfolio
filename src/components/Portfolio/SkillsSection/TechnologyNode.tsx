import React, { useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { TechNodeItem } from './skills.types';
import { getTechLogoTexture } from './techTextureCache';

interface TechnologyNodeProps {
  node: TechNodeItem;
  isDark: boolean;
  scaleFactor: number;
  isMatched: boolean;
  isSelected: boolean;
  hasSelection: boolean;
  paused: boolean;
  onSelect: (node: TechNodeItem, worldPosition: THREE.Vector3) => void;
}

export const TechnologyNode: React.FC<TechnologyNodeProps> = ({
  node,
  isDark,
  scaleFactor,
  isMatched,
  isSelected,
  hasSelection,
  paused,
  onSelect
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const bgMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const logoMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);

  const logoTexture = useMemo(
    () => getTechLogoTexture(node.id, node.svgMarkup),
    [node.id, node.svgMarkup]
  );

  const basePos = useMemo(
    () =>
      new THREE.Vector3(
        node.orbital.position[0] * scaleFactor,
        node.orbital.position[1] * scaleFactor,
        node.orbital.position[2] * scaleFactor
      ),
    [node.orbital.position, scaleFactor]
  );

  const elapsedRef = useRef(0);

  useFrame(({ camera }, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const clamped = Math.min(delta, 0.05);
    if (!paused) {
      elapsedRef.current += clamped;
    }

    // Billboard toward camera for crisp readability from every orbit angle
    group.quaternion.copy(camera.quaternion);

    // Subtle floating motion
    const bobOffset = paused
      ? 0
      : Math.sin(elapsedRef.current * node.orbital.floatSpeed + node.orbital.phase) *
        node.orbital.floatAmplitude;

    group.position.set(basePos.x, basePos.y + bobOffset, basePos.z);

    // Smooth scale & opacity interpolation for hover, selection, and category filtering
    const targetScale = !isMatched
      ? 0.25
      : isSelected
        ? 1.32
        : hovered
          ? 1.24
          : hasSelection
            ? 0.84
            : 1;

    const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, 0.14);
    group.scale.setScalar(nextScale);

    const targetLogoOpacity = !isMatched ? 0.1 : hasSelection && !isSelected ? 0.42 : 1;
    const targetBgOpacity = !isMatched
      ? 0.08
      : isSelected || hovered
        ? isDark
          ? 0.88
          : 0.96
        : isDark
          ? 0.66
          : 0.88;
    const targetRingOpacity = !isMatched
      ? 0.08
      : isSelected || hovered
        ? 0.95
        : hasSelection
          ? 0.22
          : isDark
            ? 0.55
            : 0.45;

    if (logoMatRef.current) {
      logoMatRef.current.opacity = THREE.MathUtils.lerp(
        logoMatRef.current.opacity,
        targetLogoOpacity,
        0.14
      );
    }
    if (bgMatRef.current) {
      bgMatRef.current.opacity = THREE.MathUtils.lerp(bgMatRef.current.opacity, targetBgOpacity, 0.14);
    }
    if (ringMatRef.current) {
      ringMatRef.current.opacity = THREE.MathUtils.lerp(
        ringMatRef.current.opacity,
        targetRingOpacity,
        0.14
      );
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!isMatched) return;
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!isMatched) return;
    e.stopPropagation();
    const worldPos = new THREE.Vector3();
    if (groupRef.current) {
      groupRef.current.getWorldPosition(worldPos);
    } else {
      worldPos.copy(basePos);
    }
    onSelect(node, worldPos);
  };

  const nodeRadius = 0.42 * scaleFactor;
  const ringColor = isSelected || hovered ? (isDark ? '#00E5FF' : '#0284c7') : node.accentColor;

  return (
    <group ref={groupRef} position={basePos}>
      {/* Glassmorphic Backing Disc */}
      <mesh
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <circleGeometry args={[nodeRadius, 32]} />
        <meshBasicMaterial
          ref={bgMatRef}
          color={isDark ? '#090E18' : '#ffffff'}
          transparent
          opacity={isDark ? 0.66 : 0.88}
        />
      </mesh>

      {/* Glowing Perimeter Outline Ring */}
      <mesh position={[0, 0, 0.006]}>
        <ringGeometry args={[nodeRadius * 0.96, nodeRadius * 1.06, 36]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color={ringColor}
          transparent
          opacity={isDark ? 0.55 : 0.45}
        />
      </mesh>

      {/* Authentic Technology SVG Logo */}
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[nodeRadius * 1.42, nodeRadius * 1.42]} />
        <meshBasicMaterial
          ref={logoMatRef}
          map={logoTexture}
          transparent
          opacity={1}
          depthWrite={false}
        />
      </mesh>

      {/* Lightweight Hover Tooltip (rendered only for active hovered node) */}
      {hovered && isMatched && (
        <Html
          position={[0, nodeRadius * 1.35, 0]}
          center
          style={{ pointerEvents: 'none' }}
          zIndexRange={[20, 0]}
        >
          <div className="whitespace-nowrap rounded-full border border-sky-600/35 bg-white/95 px-3 py-1 font-mono text-[11px] font-bold text-[#0A0A0A] shadow-lg backdrop-blur-md dark:border-[#00E5FF]/50 dark:bg-[#05070B]/92 dark:text-[#F5F7FA] dark:shadow-[0_0_18px_rgba(0,229,255,0.28)]">
            {node.name}
          </div>
        </Html>
      )}
    </group>
  );
};
