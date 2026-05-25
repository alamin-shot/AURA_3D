"use client";

import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { JSX } from "react";

type GLTFResult = {
  nodes: Record<string, THREE.Mesh>;
  materials: Record<string, THREE.MeshStandardMaterial>;
};

export default function SIDRASpeaker(props: JSX.IntrinsicElements["group"]) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, materials } = useGLTF(
    "/models/speaker-model/speaker.glb",
  ) as unknown as GLTFResult;

  // Animation loop
  useFrame((state) => {
    if (!groupRef.current) return;

    // Auto-rotation
    groupRef.current.rotation.y += 0.005;

    // Floating animation
    const floatOffset = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    groupRef.current.position.y = floatOffset;
  });

  return (
    <group {...props} dispose={null}>
      <group ref={groupRef}>
        <group scale={[0.1, 0.1, 0.1]} position={[0, -1, 0]}>
          <group rotation={[-Math.PI / 2, 0, 0]}>
            {nodes.Object_2 && (
              <mesh
                castShadow
                receiveShadow
                geometry={nodes.Object_2.geometry}
                material={materials.lambert29SG}
              />
            )}
            {nodes.Object_3 && (
              <mesh
                castShadow
                receiveShadow
                geometry={nodes.Object_3.geometry}
                material={materials.lambert27SG}
              />
            )}
            {nodes.Object_4 && (
              <mesh
                castShadow
                receiveShadow
                geometry={nodes.Object_4.geometry}
                material={materials.lambert28SG}
              />
            )}
          </group>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/models/speaker-model/speaker.glb");