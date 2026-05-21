"use client";

import { Stars } from "@react-three/drei";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { extend } from "@react-three/fiber";

// ✅ Extend so <fog> JSX is recognised
extend({ Fog: THREE.Fog });

interface EnvironmentSetupProps {
  showStars?: boolean;
  starCount?: number;
  ambientIntensity?: number;
  pointLightColor?: string;
  pointLightIntensity?: number;
}

/**
 * ✅ Fix: use R3F declarative <fog attach="fog"> instead of
 * mutating scene.fog directly — satisfies React Compiler rules.
 */
export default function EnvironmentSetup({
  showStars = true,
  starCount = 3000,
  ambientIntensity = 0.3,
  pointLightColor = "#00f5d4",
  pointLightIntensity = 1.5,
}: EnvironmentSetupProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  return (
    <>
      {/* ✅ Declarative fog — no scene mutation needed */}
      <fog
        attach="fog"
        args={[
          isDark ? "#080810" : "#f2f2f8",
          isDark ? 8 : 10,
          isDark ? 22 : 25,
        ]}
      />

      <ambientLight intensity={ambientIntensity} />

      <pointLight
        position={[3, 3, 3]}
        color={pointLightColor}
        intensity={pointLightIntensity}
        distance={12}
        decay={2}
      />

      <pointLight
        position={[-4, -2, 2]}
        color="#ff006e"
        intensity={0.7}
        distance={10}
        decay={2}
      />

      <directionalLight position={[0, 5, -5]} color="#7928ca" intensity={0.5} />

      {showStars && (
        <Stars
          radius={60}
          depth={50}
          count={starCount}
          factor={3}
          saturation={0.8}
          fade
          speed={0.4}
        />
      )}
    </>
  );
}
