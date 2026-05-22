"use client";

/**
 * AURA – GroundGlow
 *
 * Tron-style floor: a radial brand-color glow beneath the model,
 * layered with an animated grid to imply a high-tech reflective surface.
 *
 * Two shader planes stacked:
 *   1. Radial glow – soft brand-color halo, pulsing
 *   2. Grid lines  – thin lines that fade with distance (additive)
 */

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GroundGlowProps {
  color: string;
  isDark?: boolean;
}

const GLOW_VERT = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GLOW_FRAG = /* glsl */ `
  varying vec3 vWorldPos;
  uniform vec3  uColor;
  uniform float uTime;
  uniform float uBrightness;

  void main() {
    float dist  = length(vWorldPos.xz) / 4.0;
    float alpha = smoothstep(1.2, 0.0, dist) * 0.18 * uBrightness;

    // Slow breathing pulse
    float pulse = sin(dist * 3.5 - uTime * 0.55) * 0.5 + 0.5;
    alpha *= 0.65 + pulse * 0.35;
    alpha *= exp(-dist * 1.3);

    gl_FragColor = vec4(uColor, alpha);
  }
`;

const GRID_FRAG = /* glsl */ `
  varying vec3 vWorldPos;
  uniform vec3  uColor;
  uniform float uTime;
  uniform float uBrightness;

  float gridLine(vec2 p, float spacing, float thickness) {
    vec2 g = abs(fract(p / spacing - 0.5) - 0.5);
    float line = min(g.x, g.y);
    return 1.0 - smoothstep(0.0, thickness, line * spacing);
  }

  void main() {
    vec2  xz    = vWorldPos.xz;
    float dist  = length(xz) / 4.5;
    float fade  = smoothstep(1.3, 0.0, dist) * exp(-dist * 0.9);

    // Two grid scales – coarse + fine
    float coarse = gridLine(xz, 1.0,  0.025);
    float fine   = gridLine(xz, 0.25, 0.030) * 0.35;
    float grid   = max(coarse, fine);

    // Radial pulse ripple
    float ripple = sin(dist * 8.0 - uTime * 1.2) * 0.5 + 0.5;
    grid *= 0.55 + ripple * 0.45;

    float alpha = grid * fade * 0.14 * uBrightness;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export default function GroundGlow({ color, isDark = true }: GroundGlowProps) {
  const glowRef = useRef<THREE.Mesh>(null);
  const gridRef = useRef<THREE.Mesh>(null);
  const accent = new THREE.Color(color);
  const bright = isDark ? 1.0 : 0.5;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (glowRef.current)
      (glowRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value =
        t;
    if (gridRef.current)
      (gridRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value =
        t;
  });

  const commonUniforms = {
    uColor: { value: accent },
    uTime: { value: 0 },
    uBrightness: { value: bright },
  };

  return (
    <group position={[0, -1.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Layer 1: soft radial glow */}
      <mesh ref={glowRef}>
        <planeGeometry args={[12, 12]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{ ...commonUniforms }}
          vertexShader={GLOW_VERT}
          fragmentShader={GLOW_FRAG}
        />
      </mesh>

      {/* Layer 2: grid lines */}
      <mesh ref={gridRef}>
        <planeGeometry args={[14, 14, 1, 1]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{ ...commonUniforms }}
          vertexShader={GLOW_VERT}
          fragmentShader={GRID_FRAG}
        />
      </mesh>
    </group>
  );
}
