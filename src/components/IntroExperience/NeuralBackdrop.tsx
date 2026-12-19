import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type NeuronKind = 'soma' | 'relay' | 'sensor';

interface NeuronNode {
  kind: NeuronKind;
  vx: number;
  vy: number;
  vz: number;
  phase: number;
}

interface SynapticPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

interface NeuralBackdropProps {
  isExiting?: boolean;
}

const SOMA_COUNT = 12;
const RELAY_COUNT = 32;
const SENSOR_COUNT = 44;
const TOTAL_NODES = SOMA_COUNT + RELAY_COUNT + SENSOR_COUNT;
const PULSE_COUNT = 18;
const BOUNDS = { x: 6.4, y: 3.7, z: 2.9 };

/** Generates a soft circular radial-glow sprite texture so neurons never render as square pixels. */
function createGlowTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.22, 'rgba(186, 230, 253, 0.92)');
  grad.addColorStop(0.5, 'rgba(0, 242, 254, 0.42)');
  grad.addColorStop(1, 'rgba(0, 242, 254, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Interactive 3D multi-type synaptic neural network with pointer parallax:
 * - Soma Core Hubs (large pulsing cyan-white hubs)
 * - Relay Interneurons (mid-tier sky-cyan bridge nodes)
 * - Sensor Micro-Nodes (deep peripheral teal-cyan nodes)
 * - Synaptic Pulses (electrical action potentials firing across live axons)
 */
export const NeuralBackdrop: React.FC<NeuralBackdropProps> = ({ isExiting = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 7.2;

    const group = new THREE.Group();
    scene.add(group);

    const glowTexture = createGlowTexture();

    // Shared node coordinate table across all neuron types
    const allPositions = new Float32Array(TOTAL_NODES * 3);
    const nodes: NeuronNode[] = [];

    const somaPositions = new Float32Array(SOMA_COUNT * 3);
    const relayPositions = new Float32Array(RELAY_COUNT * 3);
    const sensorPositions = new Float32Array(SENSOR_COUNT * 3);

    const syncTypedBuffers = () => {
      somaPositions.set(allPositions.subarray(0, SOMA_COUNT * 3));
      relayPositions.set(allPositions.subarray(SOMA_COUNT * 3, (SOMA_COUNT + RELAY_COUNT) * 3));
      sensorPositions.set(allPositions.subarray((SOMA_COUNT + RELAY_COUNT) * 3));
    };

    for (let i = 0; i < TOTAL_NODES; i++) {
      const kind: NeuronKind =
        i < SOMA_COUNT ? 'soma' : i < SOMA_COUNT + RELAY_COUNT ? 'relay' : 'sensor';
      const idx = i * 3;
      const spreadScale = kind === 'soma' ? 0.78 : kind === 'relay' ? 0.92 : 1.05;

      allPositions[idx] = (Math.random() - 0.5) * BOUNDS.x * 2 * spreadScale;
      allPositions[idx + 1] = (Math.random() - 0.5) * BOUNDS.y * 2 * spreadScale;
      allPositions[idx + 2] = (Math.random() - 0.5) * BOUNDS.z * 2 * spreadScale;

      const speedFactor = kind === 'soma' ? 0.004 : kind === 'relay' ? 0.0065 : 0.008;
      nodes.push({
        kind,
        vx: (Math.random() - 0.5) * speedFactor,
        vy: (Math.random() - 0.5) * speedFactor,
        vz: (Math.random() - 0.5) * speedFactor * 0.7,
        phase: Math.random() * Math.PI * 2
      });
    }
    syncTypedBuffers();

    // 1. Soma Core Hubs + Halo Layer
    const somaGeometry = new THREE.BufferGeometry();
    const somaPosAttr = new THREE.BufferAttribute(somaPositions, 3);
    somaPosAttr.setUsage(THREE.DynamicDrawUsage);
    somaGeometry.setAttribute('position', somaPosAttr);

    const somaCoreMat = new THREE.PointsMaterial({
      size: 0.34,
      map: glowTexture,
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const somaHaloMat = new THREE.PointsMaterial({
      size: 0.64,
      map: glowTexture,
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    group.add(new THREE.Points(somaGeometry, somaCoreMat));
    group.add(new THREE.Points(somaGeometry, somaHaloMat));

    // 2. Relay Interneurons
    const relayGeometry = new THREE.BufferGeometry();
    const relayPosAttr = new THREE.BufferAttribute(relayPositions, 3);
    relayPosAttr.setUsage(THREE.DynamicDrawUsage);
    relayGeometry.setAttribute('position', relayPosAttr);

    const relayMat = new THREE.PointsMaterial({
      size: 0.21,
      map: glowTexture,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    group.add(new THREE.Points(relayGeometry, relayMat));

    // 3. Sensor Micro-Nodes
    const sensorGeometry = new THREE.BufferGeometry();
    const sensorPosAttr = new THREE.BufferAttribute(sensorPositions, 3);
    sensorPosAttr.setUsage(THREE.DynamicDrawUsage);
    sensorGeometry.setAttribute('position', sensorPosAttr);

    const sensorMat = new THREE.PointsMaterial({
      size: 0.13,
      map: glowTexture,
      color: 0x2dd4bf,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    group.add(new THREE.Points(sensorGeometry, sensorMat));

    // Dynamic Axon / Dendrite Connections with depth/type color weighting
    const maxSegments = (TOTAL_NODES * (TOTAL_NODES - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lineGeometry = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    const lineColAttr = new THREE.BufferAttribute(lineColors, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    lineColAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeometry.setAttribute('position', linePosAttr);
    lineGeometry.setAttribute('color', lineColAttr);

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    // Track active adjacency pairs so synaptic pulses fire along real live connections
    const activeEdges: [number, number][] = [];
    const adjacency: number[][] = Array.from({ length: TOTAL_NODES }, () => []);

    const somaCol = new THREE.Color('#00f2fe');
    const relayCol = new THREE.Color('#38bdf8');
    const sensorCol = new THREE.Color('#0e7490');

    const updateConnections = () => {
      activeEdges.length = 0;
      for (let i = 0; i < TOTAL_NODES; i++) {
        adjacency[i].length = 0;
      }

      let cursor = 0;
      for (let i = 0; i < TOTAL_NODES; i++) {
        const i3 = i * 3;
        const kindI = nodes[i].kind;
        for (let j = i + 1; j < TOTAL_NODES; j++) {
          const j3 = j * 3;
          const kindJ = nodes[j].kind;

          const threshold =
            kindI === 'soma' && kindJ === 'soma'
              ? 3.7
              : kindI === 'soma' || kindJ === 'soma'
                ? 2.9
                : kindI === 'relay' && kindJ === 'relay'
                  ? 2.45
                  : 1.85;

          const dx = allPositions[i3] - allPositions[j3];
          const dy = allPositions[i3 + 1] - allPositions[j3 + 1];
          const dz = allPositions[i3 + 2] - allPositions[j3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < threshold * threshold) {
            const distFade = Math.max(0.18, 1 - Math.sqrt(distSq) / threshold);
            const cA = kindI === 'soma' ? somaCol : kindI === 'relay' ? relayCol : sensorCol;
            const cB = kindJ === 'soma' ? somaCol : kindJ === 'relay' ? relayCol : sensorCol;

            linePositions[cursor] = allPositions[i3];
            linePositions[cursor + 1] = allPositions[i3 + 1];
            linePositions[cursor + 2] = allPositions[i3 + 2];
            linePositions[cursor + 3] = allPositions[j3];
            linePositions[cursor + 4] = allPositions[j3 + 1];
            linePositions[cursor + 5] = allPositions[j3 + 2];

            lineColors[cursor] = cA.r * distFade;
            lineColors[cursor + 1] = cA.g * distFade;
            lineColors[cursor + 2] = cA.b * distFade;
            lineColors[cursor + 3] = cB.r * distFade;
            lineColors[cursor + 4] = cB.g * distFade;
            lineColors[cursor + 5] = cB.b * distFade;

            cursor += 6;
            activeEdges.push([i, j]);
            adjacency[i].push(j);
            adjacency[j].push(i);
          }
        }
      }

      lineGeometry.setDrawRange(0, cursor / 3);
      linePosAttr.needsUpdate = true;
      lineColAttr.needsUpdate = true;
    };

    updateConnections();

    // 4. Traveling Synaptic Action-Potential Pulses
    const pulsePositions = new Float32Array(PULSE_COUNT * 3);
    const pulseGeometry = new THREE.BufferGeometry();
    const pulsePosAttr = new THREE.BufferAttribute(pulsePositions, 3);
    pulsePosAttr.setUsage(THREE.DynamicDrawUsage);
    pulseGeometry.setAttribute('position', pulsePosAttr);

    const pulseMat = new THREE.PointsMaterial({
      size: 0.2,
      map: glowTexture,
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    group.add(new THREE.Points(pulseGeometry, pulseMat));

    const pulses: SynapticPulse[] = Array.from({ length: PULSE_COUNT }, () => {
      const edge = activeEdges.length > 0
        ? activeEdges[Math.floor(Math.random() * activeEdges.length)]
        : [0, 1];
      return {
        fromIdx: edge[0],
        toIdx: edge[1],
        progress: Math.random(),
        speed: 0.018 + Math.random() * 0.022
      };
    });

    const updatePulses = () => {
      for (let p = 0; p < PULSE_COUNT; p++) {
        const pulse = pulses[p];
        pulse.progress += pulse.speed;

        if (pulse.progress >= 1) {
          // Hop to a connected neighbor of the destination neuron for cascading firing
          const neighbors = adjacency[pulse.toIdx];
          if (neighbors && neighbors.length > 0) {
            const nextIdx = neighbors[Math.floor(Math.random() * neighbors.length)];
            pulse.fromIdx = pulse.toIdx;
            pulse.toIdx = nextIdx;
            pulse.progress = 0;
          } else if (activeEdges.length > 0) {
            const edge = activeEdges[Math.floor(Math.random() * activeEdges.length)];
            pulse.fromIdx = edge[0];
            pulse.toIdx = edge[1];
            pulse.progress = 0;
          } else {
            pulse.progress = 0;
          }
        }

        const f3 = pulse.fromIdx * 3;
        const t3 = pulse.toIdx * 3;
        const p3 = p * 3;
        const t = pulse.progress;

        pulsePositions[p3] = allPositions[f3] + (allPositions[t3] - allPositions[f3]) * t;
        pulsePositions[p3 + 1] = allPositions[f3 + 1] + (allPositions[t3 + 1] - allPositions[f3 + 1]) * t;
        pulsePositions[p3 + 2] = allPositions[f3 + 2] + (allPositions[t3 + 2] - allPositions[f3 + 2]) * t;
      }
      pulsePosAttr.needsUpdate = true;
    };

    updatePulses();

    const disposeAll = () => {
      glowTexture?.dispose();
      somaGeometry.dispose();
      somaCoreMat.dispose();
      somaHaloMat.dispose();
      relayGeometry.dispose();
      relayMat.dispose();
      sensorGeometry.dispose();
      sensorMat.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      pulseGeometry.dispose();
      pulseMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };

    if (reducedMotion) {
      renderer.render(scene, camera);
      const ro = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w <= 0 || h <= 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.render(scene, camera);
      });
      ro.observe(container);
      return () => {
        ro.disconnect();
        disposeAll();
      };
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (event: MouseEvent) => {
      pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 0.45;
      pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 0.3;
    };
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = (time: number) => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      for (let i = 0; i < TOTAL_NODES; i++) {
        const idx = i * 3;
        const node = nodes[i];
        allPositions[idx] += node.vx;
        allPositions[idx + 1] += node.vy;
        allPositions[idx + 2] += node.vz;

        if (allPositions[idx] > BOUNDS.x || allPositions[idx] < -BOUNDS.x) node.vx *= -1;
        if (allPositions[idx + 1] > BOUNDS.y || allPositions[idx + 1] < -BOUNDS.y) node.vy *= -1;
        if (allPositions[idx + 2] > BOUNDS.z || allPositions[idx + 2] < -BOUNDS.z) node.vz *= -1;
      }

      syncTypedBuffers();
      somaPosAttr.needsUpdate = true;
      relayPosAttr.needsUpdate = true;
      sensorPosAttr.needsUpdate = true;

      // Subtle breathing pulse on Soma Core Hub halos
      somaHaloMat.opacity = 0.28 + 0.14 * Math.sin(time * 0.0024);
      somaHaloMat.size = 0.6 + 0.08 * Math.sin(time * 0.0024);

      updateConnections();
      updatePulses();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      group.rotation.y = pointer.x + time * 0.000045;
      group.rotation.x = -pointer.y;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handlePointerMove);
      resizeObserver.disconnect();
      disposeAll();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 ${
        isExiting ? 'opacity-0' : 'opacity-85'
      }`}
    />
  );
};

export default NeuralBackdrop;
