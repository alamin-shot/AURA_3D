"use client";

/**
 * AURA Pulse – True Wireless Earbuds + Charging Case
 *
 * Design language: "Quantum Droplets"
 * AirPods Pro aesthetics remixed with angular futurism and brand-color glow.
 * The case is a polished pebble; the earbuds are asymmetric teardrop forms
 * with visible touch zones and stem LED status lights.
 *
 * Geometry breakdown:
 *   Case:
 *     Body:      Capsule rotated sideways, gunmetal
 *     Lid seam:  Silver torus line
 *     Hinge:     Dark cylinder + glow dot
 *     LED strip: Tiny cylinder with neon glow
 *     Logo:      Engraved disc (darker than body)
 *   Each Earbud:
 *     Body:      Sphere (outer back = brand color, clearcoat)
 *     Touch cap: Smaller sphere dome, glowing
 *     Stem:      Slim capsule, dark anodised
 *     Ear tip:   Silicone donut (matte light grey)
 *     Status LED: Tiny neon dot on stem
 *     Vent:      Micro hole detail
 *   Connection beam: Additive arc between earbuds (subtle)
 */

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import {
  createGunmetal,
  createSilver,
  createGlow,
  createNeonGlow,
  createMatte,
  createDarkMetal,
  createBrandMetal,
} from "./material-presets";

interface ModelProps {
  color: string;
}

export default function EarbudModel({ color }: ModelProps) {
  const sceneRef = useRef<THREE.Group>(null);
  const caseRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    // Continuous auto-rotation for the whole scene
    if (sceneRef.current) {
      sceneRef.current.rotation.y += 0.005;
    }
    // Slow case sway, gentle
    if (caseRef.current) {
      caseRef.current.rotation.y =
        Math.sin(clock.getElapsedTime() * 0.18) * 0.35;
    }
  });

  return (
    <group ref={sceneRef} position={[0, 0.1, 0]}>
      {/* ── Charging Case ── */}
      <Float speed={0.45} floatIntensity={0.1}>
        <group ref={caseRef}>
          <ChargingCase color={color} />
        </group>
      </Float>

      {/* ── Earbuds ── */}
      <Earbud side="left" color={color} position={[-1.15, 0.22, 0.18]} />
      <Earbud side="right" color={color} position={[1.15, 0.22, -0.18]} />

      {/* Connection beam – subtle additive arc */}
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[1.15, 0.005, 6, 80, Math.PI]} />
        <meshBasicMaterial
          color={color}
          opacity={0.12}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ─── Charging Case ────────────────────────────────────────────────────────────

function ChargingCase({ color }: { color: string }) {
  return (
    <group>
      {/* Main body – gunmetal polished pebble */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.48, 0.9, 32, 42]} />
        <primitive object={createGunmetal()} attach="material" />
      </mesh>

      {/* Gloss finish highlight layer (just slightly bigger, transparent) */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.485, 0.905, 32, 42]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.0}
          metalness={0.0}
          transparent
          opacity={0.04}
        />
      </mesh>

      {/* Lid seam – silver line at mid-height */}
      <mesh position={[0, 0.32, 0]}>
        <torusGeometry args={[0.475, 0.013, 10, 52]} />
        <primitive object={createSilver()} attach="material" />
      </mesh>

      {/* Rear hinge bump */}
      <mesh position={[0, 0.32, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.09, 18]} />
        <primitive object={createDarkMetal()} attach="material" />
      </mesh>

      {/* LED status indicator – front face, neon glow */}
      <mesh position={[0.28, 0.38, 0.45]}>
        <cylinderGeometry args={[0.022, 0.022, 0.008, 14]} />
        <primitive object={createNeonGlow(color, 2.5)} attach="material" />
      </mesh>

      {/* Pairing button – small pill on back */}
      <mesh position={[0, 0.1, -0.47]} rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.018, 0.06, 6, 12]} />
        <primitive object={createDarkMetal()} attach="material" />
      </mesh>

      {/* Logo circle – engraved front face */}
      <mesh position={[0, 0, 0.47]}>
        <cylinderGeometry args={[0.13, 0.13, 0.006, 28]} />
        <meshStandardMaterial color="#252530" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* USB-C port – underside */}
      <mesh position={[0, -0.46, 0.1]} rotation={[Math.PI / 6, 0, 0]}>
        <boxGeometry args={[0.12, 0.012, 0.03]} />
        <primitive object={createDarkMetal()} attach="material" />
      </mesh>
    </group>
  );
}

// ─── Earbud ──────────────────────────────────────────────────────────────────

interface EarbudProps {
  side: "left" | "right";
  color: string;
  position: [number, number, number];
}

function Earbud({ side, color, position }: EarbudProps) {
  const ledRef = useRef<THREE.Mesh>(null);
  const touchRef = useRef<THREE.Mesh>(null);

  const flip = side === "left" ? 1 : -1;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // LED breathing
    if (ledRef.current) {
      const mat = ledRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity =
        1.5 + Math.sin(t * 1.8 + (side === "left" ? 0 : Math.PI)) * 0.7;
    }
    // Touch panel subtle pulse
    if (touchRef.current) {
      const mat = touchRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity =
        0.4 + Math.sin(t * 0.8 + (side === "left" ? 0 : 1.4)) * 0.2;
    }
  });

  return (
    <Float speed={0.9} floatIntensity={0.22}>
      <group position={position} rotation={[0, flip * 0.15, 0]}>
        {/* ── Main body – brand color, polished ── */}
        <mesh>
          <sphereGeometry args={[0.3, 32, 32]} />
          <primitive object={createBrandMetal(color, 0.06)} attach="material" />
        </mesh>

        {/* Touch surface cap – glowing dome on outer face */}
        <mesh
          ref={touchRef}
          position={[flip * 0.12, 0.1, flip * 0.24]}
          rotation={[0.3, flip * 0.4, 0]}
        >
          <sphereGeometry
            args={[0.14, 22, 22, 0, Math.PI * 2, 0, Math.PI * 0.55]}
          />
          <primitive object={createGlow(color, 0.5)} attach="material" />
        </mesh>

        {/* Touch cap edge ring */}
        <mesh position={[flip * 0.13, 0.09, flip * 0.23]}>
          <torusGeometry args={[0.135, 0.009, 8, 28]} />
          <primitive object={createSilver()} attach="material" />
        </mesh>

        {/* ── Stem – dark anodised slim rod ── */}
        <mesh position={[flip * 0.06, -0.58, flip * 0.06]}>
          <capsuleGeometry args={[0.055, 0.54, 8, 16]} />
          <primitive object={createGunmetal()} attach="material" />
        </mesh>

        {/* Stem accent stripe */}
        <mesh
          position={[flip * 0.06, -0.78, flip * 0.06]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.057, 0.006, 6, 20]} />
          <primitive object={createSilver()} attach="material" />
        </mesh>

        {/* Status LED on stem */}
        <mesh ref={ledRef} position={[flip * 0.115, -0.52, flip * 0.105]}>
          <sphereGeometry args={[0.014, 10, 10]} />
          <primitive object={createNeonGlow(color, 2.0)} attach="material" />
        </mesh>

        {/* Microphone grille port */}
        <mesh position={[flip * 0.08, -0.72, flip * 0.09]}>
          <cylinderGeometry args={[0.018, 0.018, 0.012, 10]} />
          <meshStandardMaterial
            color="#1e1e26"
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>

        {/* Charging contact tip */}
        <mesh position={[flip * 0.06, -0.88, flip * 0.06]}>
          <cylinderGeometry args={[0.044, 0.04, 0.022, 14]} />
          <primitive object={createSilver()} attach="material" />
        </mesh>

        {/* ── Ear tip – silicone, light matte ── */}
        <mesh
          position={[flip * 0.19, 0.12, flip * 0.14]}
          rotation={[0.2, 0, flip * 0.5]}
        >
          <torusGeometry args={[0.12, 0.052, 12, 28]} />
          <primitive object={createMatte("#9090a0")} attach="material" />
        </mesh>

        {/* Ear tip inner cone – acoustic channel */}
        <mesh
          position={[flip * 0.2, 0.13, flip * 0.16]}
          rotation={[0.2, flip * 0.4, flip * 0.5]}
        >
          <coneGeometry args={[0.065, 0.1, 18, 1, true]} />
          <meshStandardMaterial
            color="#6a6a78"
            roughness={0.8}
            metalness={0.0}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}
