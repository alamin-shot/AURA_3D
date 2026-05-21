"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Torus, Box } from "@react-three/drei";
import * as THREE from "three";

// ✅ Full self-contained props — no dependency on types/index.ts FloatingObjectProps
export interface FloatingObjectProps {
  shape?: "sphere" | "torus" | "box" | "octahedron";
  scale?: number | [number, number, number];
  rotationSpeed?: number;
  position?: [number, number, number];
  color?: string;
  emissive?: string;
  wireframe?: boolean;
  distort?: number;
  floatAmplitude?: number;
  floatSpeed?: number;
}

export default function FloatingObject({
  shape = "sphere",
  scale = 1,
  rotationSpeed = 0.4,
  position = [0, 0, 0],
  color = "#00f5d4",
  emissive = "#003322",
  wireframe = false,
  distort = 0.35,
  floatAmplitude = 0.35,
  floatSpeed = 1.2,
}: FloatingObjectProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003 * rotationSpeed;
      meshRef.current.rotation.y += 0.005 * rotationSpeed;
      meshRef.current.rotation.z += 0.001 * rotationSpeed;
    }
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(t * floatSpeed) * floatAmplitude;
    }
  });

  const scaleArr: [number, number, number] = Array.isArray(scale)
    ? (scale as [number, number, number])
    : [scale, scale, scale];

  const material = wireframe ? (
    <meshBasicMaterial color={color} wireframe />
  ) : (
    <MeshDistortMaterial
      color={color}
      emissive={emissive}
      emissiveIntensity={0.3}
      roughness={0.15}
      metalness={0.85}
      distort={distort}
      speed={1.8}
    />
  );

  return (
    <group ref={groupRef} position={position}>
      {shape === "sphere" && (
        <Sphere ref={meshRef} args={[1, 64, 64]} scale={scaleArr}>
          {material}
        </Sphere>
      )}
      {shape === "torus" && (
        <Torus ref={meshRef} args={[1, 0.35, 32, 100]} scale={scaleArr}>
          {material}
        </Torus>
      )}
      {shape === "box" && (
        <Box ref={meshRef} args={[1.5, 1.5, 1.5]} scale={scaleArr}>
          {material}
        </Box>
      )}
      {shape === "octahedron" && (
        <mesh ref={meshRef} scale={scaleArr}>
          <octahedronGeometry args={[1, 0]} />
          {material}
        </mesh>
      )}
    </group>
  );
}
