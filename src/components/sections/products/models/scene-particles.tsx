"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SceneParticlesProps {
  color: string;
  count?: number;
  spread?: number;
  isDark?: boolean;
}

export default function SceneParticles({
  color,
  count = 320,
  spread = 4.5,
  isDark = true,
}: SceneParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const [geometryData, setGeometryData] = useState<Float32Array | null>(null);
  const phasesRef = useRef<Float32Array | null>(null);

  useEffect(() => {
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = (0.5 + Math.random() * 0.5) * spread;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      phases[i] = Math.random() * Math.PI * 2;
    }
    phasesRef.current = phases;
    // Defer setState so it's not synchronous in the effect
    const raf = requestAnimationFrame(() => setGeometryData(positions));
    return () => cancelAnimationFrame(raf);
  }, [count, spread]);

  useFrame(({ clock }) => {
    if (!pointsRef.current || !phasesRef.current) return;
    const t = clock.getElapsedTime();
    const pos = pointsRef.current.geometry.attributes.position;
    const arr = pos.array as Float32Array;
    const phases = phasesRef.current;

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += 0.0004;
      arr[i * 3] += Math.sin(t * 0.3 + phases[i]) * 0.00035;
      arr[i * 3 + 2] += Math.cos(t * 0.25 + phases[i]) * 0.00025;
      if (arr[i * 3 + 1] > spread) arr[i * 3 + 1] = -spread;
    }
    pos.needsUpdate = true;
  });

  if (!isDark || !geometryData) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[geometryData, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.016}
        sizeAttenuation
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
