"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Torus, Sphere, Float } from "@react-three/drei";
import * as THREE from "three";
import ThreeScene from "@/components/three/three-scene";
import ParticleField from "@/components/three/particle-field";
import EnvironmentSetup from "@/components/three/environment-setup";

interface ProductViewerSceneProps {
  productId: string;
  color: string;
}

export default function ProductViewerScene({
  productId,
  color,
}: ProductViewerSceneProps) {
  return (
    <ThreeScene
      camera={{ position: [0, 0, 5.5], fov: 48 }}
      dpr={[1, 1.5]}
      className="w-full h-full"
    >
      <EnvironmentSetup
        showStars={false}
        ambientIntensity={0.4}
        pointLightColor={color}
        pointLightIntensity={2}
      />
      <ParticleField
        count={600}
        colors={[color, "#ffffff"]}
        movementPattern="drift"
        size={0.012}
        spread={4}
        speed={0.2}
      />
      {productId === "aura-x1" && <HeadphoneModel color={color} />}
      {productId === "aura-sphere" && <SpeakerModel color={color} />}
      {productId === "aura-pulse" && <EarbudModel color={color} />}
    </ThreeScene>
  );
}

function HeadphoneModel({ color }: { color: string }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.6;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.1;
  });

  return (
    <group ref={groupRef}>
      <Torus
        args={[1, 0.38, 32, 100]}
        position={[-1.3, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.15}
          distort={0.1}
          roughness={0.1}
          metalness={0.9}
        />
      </Torus>
      <Torus
        args={[1, 0.38, 32, 100]}
        position={[1.3, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.15}
          distort={0.1}
          roughness={0.1}
          metalness={0.9}
        />
      </Torus>
      <mesh position={[0, 1.15, 0]}>
        <torusGeometry args={[1.3, 0.08, 16, 60, Math.PI]} />
        <meshStandardMaterial
          color="#cccccc"
          roughness={0.2}
          metalness={0.95}
        />
      </mesh>
      <Sphere args={[0.18, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </Sphere>
      <Torus args={[2.2, 0.008, 8, 120]}>
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </Torus>
    </group>
  );
}

// ✅ Ring data computed outside component — no Math.random during render
const SPEAKER_RINGS = Array.from({ length: 5 }, (_, i) => ({
  radius: 1.5 + i * 0.28,
  // ✅ Seeded values instead of Math.random()
  rotation: [i * 0.628, i * 1.257, 0] as [number, number, number],
  opacity: 0.12 + (4 - i) * 0.06,
}));

function SpeakerModel({ color }: { color: string }) {
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.004;
      sphereRef.current.rotation.x = Math.sin(t * 0.5) * 0.1;
    }
    if (ringsRef.current) ringsRef.current.rotation.z += 0.006;
  });

  return (
    <group>
      <Float speed={1.2} floatIntensity={0.3}>
        <Sphere ref={sphereRef} args={[1.15, 64, 64]}>
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            distort={0.3}
            roughness={0.05}
            metalness={0.8}
            speed={1.5}
          />
        </Sphere>
      </Float>
      <group ref={ringsRef}>
        {SPEAKER_RINGS.map((r, i) => (
          <Torus key={i} args={[r.radius, 0.012, 8, 120]} rotation={r.rotation}>
            <meshBasicMaterial
              color={color}
              transparent
              opacity={r.opacity}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </Torus>
        ))}
      </group>
    </group>
  );
}

function EarbudModel({ color }: { color: string }) {
  const lRef = useRef<THREE.Mesh>(null);
  const rRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (lRef.current) lRef.current.position.y = Math.sin(t * 1.1) * 0.18;
    if (rRef.current) rRef.current.position.y = -Math.sin(t * 1.1) * 0.18;
  });

  return (
    <group>
      <Float speed={1} floatIntensity={0.2}>
        <group position={[-0.85, 0, 0]}>
          <mesh ref={lRef}>
            <sphereGeometry args={[0.55, 32, 32]} />
            <MeshDistortMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.25}
              distort={0.25}
              roughness={0.08}
              metalness={0.85}
            />
          </mesh>
          <mesh position={[0, -0.85, 0]}>
            <capsuleGeometry args={[0.1, 0.6, 8, 16]} />
            <meshStandardMaterial
              color="#1a1a2e"
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>
          <pointLight color={color} intensity={1.5} distance={2.5} />
        </group>
      </Float>

      <Float speed={1.3} floatIntensity={0.2}>
        <group position={[0.85, 0, 0]}>
          <mesh ref={rRef}>
            <sphereGeometry args={[0.55, 32, 32]} />
            <MeshDistortMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.25}
              distort={0.25}
              roughness={0.08}
              metalness={0.85}
            />
          </mesh>
          <mesh position={[0, -0.85, 0]}>
            <capsuleGeometry args={[0.1, 0.6, 8, 16]} />
            <meshStandardMaterial
              color="#1a1a2e"
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>
          <pointLight color={color} intensity={1.5} distance={2.5} />
        </group>
      </Float>

      {/* ✅ rotation belongs on <mesh>, not on <cylinderGeometry> */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.008, 0.008, 1.7, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>

      <Torus args={[0.28, 0.02, 8, 60]}>
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </Torus>
    </group>
  );
}
