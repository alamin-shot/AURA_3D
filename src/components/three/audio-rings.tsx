"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Torus } from "@react-three/drei";
import * as THREE from "three";

interface AudioRingsProps {
  count?: number;
  color?: string;
  spread?: number;
  speed?: number;
}

/**
 * AudioRings — concentric torus rings that pulse and rotate
 * to simulate a visualiser / audio waveform in 3D space.
 */
export default function AudioRings({
  count = 6,
  color = "#00f5d4",
  spread = 0.7,
  speed = 0.6,
}: AudioRingsProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Build ring data once
  const rings = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        radius: 1.2 + i * spread,
        tube: 0.018 + (count - i) * 0.003,
        phase: (i / count) * Math.PI * 2,
        rotOffset: (i / count) * 0.6,
      })),
    [count, spread],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, i) => {
      const ring = rings[i];
      const scale = 1 + Math.sin(t * 1.4 + ring.phase) * 0.06;

      child.scale.set(scale, scale, 1);
      child.rotation.z = t * 0.15 * (i % 2 === 0 ? 1 : -1) + ring.rotOffset;
      (child as THREE.Mesh).rotation.x = t * 0.08 + ring.phase;

      // Pulse opacity via material
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = 0.25 + Math.sin(t * 2 + ring.phase) * 0.2;
    });
  });

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <Torus key={i} args={[ring.radius, ring.tube, 12, 120]}>
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.4}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </Torus>
      ))}
    </group>
  );
}
