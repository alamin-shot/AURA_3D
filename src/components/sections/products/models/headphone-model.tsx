"use client";

/**
 * AURA – "Sonic Halo" Neural Headphone
 *
 * Radical redesign: no overhead band. A rear‑wrap arc connects to
 * floating ear pods via magnetic energy tethers. A collar ring
 * anchors the base. Futuristic, levitating, unmistakable.
 */
import React from "react";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import {
  createMetal,
  createSilver,
  createGlow,
  createNeonGlow,
  createBrandMetal,
  createDarkMetal,
  createMatte,
} from "./material-presets";

export default function HeadphoneModel({ color }: { color: string }) {
  const collarRef = useRef<THREE.Group>(null);
  const energyRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (collarRef.current) {
      collarRef.current.rotation.y = Math.sin(t * 0.2) * 0.15;
    }
    if (energyRef.current) {
      energyRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        if (mat && !Array.isArray(mat)) {
          mat.opacity = 0.25 + Math.sin(t * 3 + i) * 0.12;
        }
      });
    }
  });

  return (
    <group position={[0, 0.25, 0]} rotation={[0, 0, 0]}>
      <Float speed={0.4} floatIntensity={0.08} rotationIntensity={0}>
        {/* Collar ring – sits around the neck */}
        <group ref={collarRef}>
          <CollarAssembly color={color} />
        </group>

        {/* Floating ear pods */}
        <EarPod side="left" color={color} />
        <EarPod side="right" color={color} />

        {/* Energy tethers between collar and ear pods */}
        <EnergyTethers color={color} ref={energyRef} />
      </Float>
    </group>
  );
}

// ─── Collar Assembly (wraps behind the neck) ──────────────────────────────

function CollarAssembly({ color }: { color: string }) {
  return (
    <group>
      {/* Main collar ring – metallic, low around y= -0.3, radius=1.1 */}
      <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.08, 20, 80, Math.PI * 0.9]} />
        <primitive object={createDarkMetal()} attach="material" />
      </mesh>

      {/* Inner cushion – soft matte */}
      <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.02, 0.06, 16, 80, Math.PI * 0.9]} />
        <primitive object={createMatte("#3a3a44")} attach="material" />
      </mesh>

      {/* Accent strip – silver line along the back */}
      <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.12, 0.012, 8, 80, Math.PI * 0.85]} />
        <primitive object={createSilver()} attach="material" />
      </mesh>

      {/* Two small LED dots at the front tips of the collar */}
      <mesh position={[0.9, -0.3, 0.6]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <primitive object={createNeonGlow(color, 2.0)} attach="material" />
      </mesh>
      <mesh position={[-0.9, -0.3, 0.6]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <primitive object={createNeonGlow(color, 2.0)} attach="material" />
      </mesh>

      {/* Rear spine – subtle vertical element for structure */}
      <mesh position={[0, -0.15, -0.35]}>
        <boxGeometry args={[0.03, 0.3, 0.08]} />
        <primitive object={createDarkMetal()} attach="material" />
      </mesh>
    </group>
  );
}

// ─── Ear Pod (floating near the ear) ──────────────────────────────────────

function EarPod({ side, color }: { side: "left" | "right"; color: string }) {
  const podRef = useRef<THREE.Group>(null);
  const x = side === "left" ? -1.05 : 1.05;
  const z = 0.45;

  useFrame(({ clock }) => {
    if (!podRef.current) return;
    const t = clock.getElapsedTime();
    // Gentle magnetic levitation wobble
    podRef.current.position.y =
      0.1 + Math.sin(t * 1.2 + (side === "left" ? 0 : Math.PI)) * 0.04;
    podRef.current.position.z =
      z + Math.cos(t * 0.9 + (side === "left" ? 0 : 1.5)) * 0.03;
  });

  return (
    <group ref={podRef} position={[x, 0.1, z]}>
      {/* Pod body – sleek teardrop shape (flattened sphere + cone) */}
      <mesh>
        <sphereGeometry args={[0.22, 32, 32]} />
        <primitive object={createBrandMetal(color, 0.08)} attach="material" />
      </mesh>

      {/* Outer face plate – polished metal */}
      <mesh position={[0, 0, 0.15]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 0.04, 32]} />
        <primitive object={createSilver()} attach="material" />
      </mesh>

      {/* Inner face (driver side) – dark mesh */}
      <mesh position={[0, 0, -0.12]}>
        <cylinderGeometry args={[0.16, 0.16, 0.02, 32]} />
        <meshStandardMaterial color="#1e1e28" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* Accent ring – glowing */}
      <mesh position={[0, 0, 0.15]}>
        <torusGeometry args={[0.19, 0.012, 8, 32]} />
        <primitive object={createGlow(color, 0.9)} attach="material" />
      </mesh>

      {/* Ear cushion – silicone donut (inward facing) */}
      <mesh position={[0, 0, -0.1]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.15, 0.05, 12, 28]} />
        <primitive object={createMatte("#6a6a78")} attach="material" />
      </mesh>

      {/* Magnetic connector nub at the top – silver */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.08, 8]} />
        <primitive object={createSilver()} attach="material" />
      </mesh>

      {/* Mini LED status dot */}
      <mesh position={[0.12, -0.12, 0.18]}>
        <sphereGeometry args={[0.015, 6, 6]} />
        <primitive object={createNeonGlow(color, 2.5)} attach="material" />
      </mesh>
    </group>
  );
}

// ─── Energy Tethers (magnetic field lines between collar and pods) ────────

const EnergyTethers = React.forwardRef<THREE.Group, { color: string }>(
  function EnergyTethers({ color }, ref) {
    const sides = ["left", "right"] as const;
    const tetherCount = 3;

    return (
      <group ref={ref}>
        {sides.map((side) =>
          Array.from({ length: tetherCount }).map((_, idx) => {
            const xSign = side === "left" ? -1 : 1;
            const progress = idx / (tetherCount - 1);

            const startX = xSign * (0.7 + progress * 0.4);
            const startY = -0.3 + progress * 0.3;
            const startZ = 0.1 + progress * 0.2;

            const endX = xSign * 1.05;
            const endY = 0.1;
            const endZ = 0.45;

            const cpX = (startX + endX) / 2 + xSign * 0.1;
            const cpY = 0.5;
            const cpZ = (startZ + endZ) / 2 + 0.2;

            const segments = 8;
            const points = Array.from({ length: segments + 1 }).map((_, s) => {
              const t = s / segments;
              const x =
                (1 - t) ** 2 * startX + 2 * (1 - t) * t * cpX + t ** 2 * endX;
              const y =
                (1 - t) ** 2 * startY + 2 * (1 - t) * t * cpY + t ** 2 * endY;
              const z =
                (1 - t) ** 2 * startZ + 2 * (1 - t) * t * cpZ + t ** 2 * endZ;
              return new THREE.Vector3(x, y, z);
            });

            return points.map((pos, si) => (
              <mesh key={`tether-${side}-${idx}-${si}`} position={pos}>
                <sphereGeometry args={[0.012, 4, 4]} />
                <meshBasicMaterial
                  color={color}
                  opacity={0.15 + (si / segments) * 0.2}
                  transparent
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            ));
          }),
        )}
      </group>
    );
  },
);
