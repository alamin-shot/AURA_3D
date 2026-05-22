"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SceneLightingProps {
  accentColor: string;
}

export default function SceneLighting({ accentColor }: SceneLightingProps) {
  const keyRef = useRef<THREE.SpotLight>(null);
  const fillRef = useRef<THREE.PointLight>(null);
  const color = new THREE.Color(accentColor);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.4;
    if (keyRef.current) keyRef.current.intensity = 3.5 + Math.sin(t) * 0.4;
    if (fillRef.current)
      fillRef.current.intensity = 1.2 + Math.cos(t * 1.4) * 0.2;
  });

  return (
    <>
      {/* Key light — front-right, warm */}
      <spotLight
        ref={keyRef}
        position={[4, 4, 5]}
        angle={0.5}
        penumbra={0.5}
        intensity={3.5}
        color="#ffffff"
        distance={18}
      />

      {/* Accent colored light — side */}
      <spotLight
        position={[3, 1, -4]}
        angle={0.45}
        penumbra={0.6}
        intensity={2.0}
        color={color}
        distance={14}
      />

      {/* Fill light — left side, prevents shadows */}
      <pointLight
        ref={fillRef}
        position={[-3, 2, -2]}
        intensity={1.2}
        color="#c8d0ff"
        distance={10}
      />

      {/* Top down — highlights upper surfaces */}
      <pointLight
        position={[0, 5, 0]}
        intensity={1.0}
        color="#ffffff"
        distance={10}
      />

      {/* Bottom bounce — lifts dark undersides */}
      <pointLight
        position={[0, -3, 3]}
        intensity={0.6}
        color="#8899bb"
        distance={8}
      />

      {/* Back rim light — edge definition */}
      <pointLight
        position={[0, 0, -6]}
        intensity={0.8}
        color={color}
        distance={10}
      />

      {/* Ambient — raises overall brightness */}
      <ambientLight intensity={0.4} color="#334455" />
    </>
  );
}
