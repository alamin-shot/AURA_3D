"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ParticleFieldProps } from "@/types";

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function buildGeometry(count: number, spread: number, colors: string[]) {
  const positions = new Float32Array(count * 3);
  const colorArr = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const radii = new Float32Array(count);
  const angles = new Float32Array(count);
  const palette = colors.map((hex) => new THREE.Color(hex));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = randomBetween(-spread, spread);
    positions[i3 + 1] = randomBetween(-spread, spread);
    positions[i3 + 2] = randomBetween(-spread / 2, spread / 2);

    const base = palette[Math.floor(Math.random() * palette.length)].clone();
    base.offsetHSL(randomBetween(-0.04, 0.04), 0, randomBetween(-0.1, 0.1));
    colorArr[i3] = base.r;
    colorArr[i3 + 1] = base.g;
    colorArr[i3 + 2] = base.b;

    phases[i] = randomBetween(0, Math.PI * 2);
    radii[i] = randomBetween(0.5, spread);
    angles[i] = randomBetween(0, Math.PI * 2);
  }

  return { positions, colorArr, phases, radii, angles };
}

export default function ParticleField({
  count = 2500,
  colors = ["#00f5d4", "#7928ca", "#ff006e"],
  movementPattern = "drift",
  size = 0.018,
  spread = 7,
  speed = 0.3,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { clock } = useThree();

  // ✅ useMemo instead of useRef — safe to read during render
  // Empty deps intentional: geometry is generated once and never changes
  const { positions, colorArr, phases, radii, angles } = useMemo(
    () => buildGeometry(count, spread, colors),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // ✅ Pre-slice buffers for JSX — computed in useMemo, not during render inline
  const positionSlice = useMemo(() => positions.slice(), [positions]);
  const colorSlice = useMemo(() => colorArr.slice(), [colorArr]);

  useFrame(() => {
    const pts = pointsRef.current;
    if (!pts) return;

    const t = clock.getElapsedTime() * speed;
    const pos = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phase = phases[i];
      const r = radii[i];

      switch (movementPattern) {
        case "drift":
          arr[i3] = positions[i3] + Math.cos(t * 0.7 + phase) * 0.2;
          arr[i3 + 1] = positions[i3 + 1] + Math.sin(t + phase) * 0.4;
          break;
        case "wave":
          arr[i3 + 1] =
            positions[i3 + 1] + Math.sin(t + positions[i3] * 0.5) * 0.6;
          break;
        case "pulse":
          arr[i3] = positions[i3] * (1 + Math.sin(t * 2 + phase) * 0.05);
          arr[i3 + 1] =
            positions[i3 + 1] * (1 + Math.sin(t * 2 + phase) * 0.05);
          arr[i3 + 2] =
            positions[i3 + 2] * (1 + Math.sin(t * 2 + phase) * 0.05);
          break;
        case "orbit": {
          const a = angles[i] + t * 0.2;
          arr[i3] = Math.cos(a) * r;
          arr[i3 + 1] = Math.sin(a) * r * 0.5;
          arr[i3 + 2] = positions[i3 + 2];
          break;
        }
        case "vortex": {
          const a = angles[i] + t * (0.3 / r);
          const newR = r + Math.sin(t * 0.5 + phase) * 0.1;
          arr[i3] = Math.cos(a) * newR;
          arr[i3 + 1] = positions[i3 + 1] + Math.sin(t * 0.5 + phase) * 0.3;
          arr[i3 + 2] = Math.sin(a) * newR;
          break;
        }
      }
    }

    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        {/* ✅ Pre-sliced in useMemo — no ref access during render */}
        <bufferAttribute
          attach="attributes-position"
          args={[positionSlice, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colorSlice, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
