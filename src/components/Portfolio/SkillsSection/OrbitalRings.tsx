import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface OrbitalRingsProps {
  isDark: boolean;
  scaleFactor: number;
  particleCount: number;
  paused: boolean;
}

const RING_CONFIGS: Array<{
  radius: number;
  tube: number;
  tilt: [number, number, number];
  speed: number;
  useSecondary?: boolean;
}> = [
  { radius: 3.1, tube: 0.012, tilt: [1.18, 0.25, 0], speed: 0.08 },
  { radius: 4.15, tube: 0.01, tilt: [-0.82, 0.48, 0.3], speed: -0.055, useSecondary: true },
  { radius: 5.2, tube: 0.009, tilt: [0.42, -0.64, 0.2], speed: 0.04 }
];

export const OrbitalRings: React.FC<OrbitalRingsProps> = ({
  isDark,
  scaleFactor,
  particleCount,
  paused
}) => {
  const ringRefs = useRef<Array<THREE.Mesh | null>>([]);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Deterministic pseudo-random spherical scatter
      const u = ((i * 73.13) % 100) / 100;
      const v = ((i * 37.91) % 100) / 100;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = (4.6 + ((i * 19.7) % 52) / 10) * scaleFactor;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.78;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, [particleCount, scaleFactor]);

  useFrame((_, delta) => {
    if (paused) return;
    const clamped = Math.min(delta, 0.05);
    ringRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      mesh.rotation.z += clamped * RING_CONFIGS[idx].speed;
    });
    if (pointsRef.current) {
      pointsRef.current.rotation.y += clamped * 0.024;
    }
  });

  const primaryColor = isDark ? '#00E5FF' : '#0284c7';
  const secondaryColor = isDark ? '#268BFF' : '#3b82f6';

  return (
    <group>
      {RING_CONFIGS.map((ring, idx) => (
        <mesh
          key={ring.radius}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          rotation={ring.tilt}
        >
          <torusGeometry args={[ring.radius * scaleFactor, ring.tube, 12, 128]} />
          <meshBasicMaterial
            color={ring.useSecondary ? secondaryColor : primaryColor}
            transparent
            opacity={isDark ? (ring.useSecondary ? 0.24 : 0.34) : 0.2}
          />
        </mesh>
      ))}

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={primaryColor}
          size={isDark ? 0.055 : 0.048}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.52 : 0.32}
          depthWrite={false}
        />
      </points>
    </group>
  );
};
