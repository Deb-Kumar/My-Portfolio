import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface CentralSphereProps {
  isDark: boolean;
  scaleFactor: number;
  paused: boolean;
}

export const CentralSphere: React.FC<CentralSphereProps> = ({ isDark, scaleFactor, paused }) => {
  const outerShellRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (paused) return;
    const clamped = Math.min(delta, 0.05);
    if (outerShellRef.current) {
      outerShellRef.current.rotation.y += clamped * 0.18;
      outerShellRef.current.rotation.x += clamped * 0.06;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= clamped * 0.12;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z += clamped * 0.08;
    }
  });

  const radius = 1.48 * scaleFactor;
  const accentCyan = isDark ? '#00E5FF' : '#0284c7';
  const accentBlue = isDark ? '#268BFF' : '#2563eb';

  return (
    <group>
      {/* Inner Dark Metallic / Glass Core */}
      <mesh ref={innerCoreRef}>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshPhysicalMaterial
          color={isDark ? '#070c16' : '#dce6f2'}
          metalness={isDark ? 0.72 : 0.25}
          roughness={isDark ? 0.18 : 0.22}
          clearcoat={0.9}
          clearcoatRoughness={0.14}
          transparent
          opacity={isDark ? 0.92 : 0.88}
          emissive={isDark ? '#041426' : '#bae6fd'}
          emissiveIntensity={isDark ? 0.45 : 0.2}
        />
      </mesh>

      {/* Outer Futuristic Wireframe Lattice Shell */}
      <mesh ref={outerShellRef}>
        <icosahedronGeometry args={[radius * 1.07, 2]} />
        <meshBasicMaterial
          color={accentCyan}
          wireframe
          transparent
          opacity={isDark ? 0.26 : 0.22}
        />
      </mesh>

      {/* Atmospheric Rim Glow Halo */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[radius * 1.24, 32, 32]} />
        <meshBasicMaterial
          color={accentBlue}
          transparent
          opacity={isDark ? 0.08 : 0.06}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Equatorial Accent Ring */}
      <mesh rotation={[Math.PI / 2.2, 0.18, 0]}>
        <torusGeometry args={[radius * 1.16, 0.016, 16, 96]} />
        <meshBasicMaterial color={accentCyan} transparent opacity={isDark ? 0.62 : 0.48} />
      </mesh>

      {/* Central Typography */}
      <Text
        position={[0, 0.12 * scaleFactor, radius * 1.12]}
        fontSize={0.23 * scaleFactor}
        fontWeight="bold"
        maxWidth={2.3 * scaleFactor}
        textAlign="center"
        letterSpacing={0.12}
        color={isDark ? '#F5F7FA' : '#0A0A0A'}
        outlineWidth={0.01 * scaleFactor}
        outlineColor={isDark ? '#F5F7FA' : '#0A0A0A'}
        anchorX="center"
        anchorY="middle"
      >
        MY TECH
      </Text>
      <Text
        position={[0, -0.16 * scaleFactor, radius * 1.12]}
        fontSize={0.23 * scaleFactor}
        fontWeight="bold"
        maxWidth={2.3 * scaleFactor}
        textAlign="center"
        letterSpacing={0.14}
        color={accentCyan}
        outlineWidth={0.01 * scaleFactor}
        outlineColor={accentCyan}
        anchorX="center"
        anchorY="middle"
      >
        STACK
      </Text>
    </group>
  );
};
