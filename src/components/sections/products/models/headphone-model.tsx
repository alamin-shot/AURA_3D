"use client";

import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

export default function NeonHeadphones(props: Record<string, unknown>) {
  const groupRef = useRef<THREE.Group>(null);
  const metalMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  // Load the GLB with its original materials
  const { nodes, materials } = useGLTF("/models/headphones-model/headphones.gltf");

  // Store the Metal1 material reference for neon animation
  useEffect(() => {
    if (materials.Metal1) {
      metalMaterialRef.current = materials.Metal1 as THREE.MeshStandardMaterial;

      // Configure Metal1 as the neon material
      metalMaterialRef.current.emissive = new THREE.Color("#00f5d4");
      metalMaterialRef.current.emissiveIntensity = 5.0;
      metalMaterialRef.current.toneMapped = false;
    }

    return () => {
      metalMaterialRef.current = null;
    };
  }, [materials]);

  // Animate rotation and neon pulse
  useFrame((state) => {
    if (groupRef.current) {
      // Auto-rotate the entire model
      groupRef.current.rotation.y += 0.005;
    }

    // Pulse the neon effect on Metal1 material
    if (metalMaterialRef.current) {
      const time = state.clock.elapsedTime;
      const pulseIntensity = 3 + Math.sin(time * 4) * 2; // Pulsing between 1 and 5

      metalMaterialRef.current.emissiveIntensity = pulseIntensity;

      // Color shift for radiation effect
      const hue = 0.48 + Math.sin(time * 2) * 0.02;
      metalMaterialRef.current.emissive.setHSL(hue, 1, 0.5);
    }
  });

  return (
    <group {...props} dispose={null}>
      <group ref={groupRef}>
        <group
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[0.6, 0.6, 0.6]}
          position={[0, -1, 0]}
        >
          <group rotation={[Math.PI / 2, 0, 0]}>
            {/* Left Ear Cup */}
            <group position={[-1.7, 0, 0]} rotation={[0, 0, 0.157]}>
              {nodes.defaultMaterial_11 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_11 as THREE.Mesh).geometry}
                  material={materials.Color1}
                />
              )}
              {nodes.defaultMaterial_12 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_12 as THREE.Mesh).geometry}
                  material={materials.Metal1}
                />
              )}
              {nodes.defaultMaterial_13 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_13 as THREE.Mesh).geometry}
                  material={materials.Almo}
                  rotation={[2.893, 0, 0]}
                />
              )}
              {nodes.defaultMaterial_14 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_14 as THREE.Mesh).geometry}
                  material={materials.Almo}
                />
              )}
              {nodes.defaultMaterial_15 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_15 as THREE.Mesh).geometry}
                  material={materials.Color1}
                />
              )}
              {nodes.defaultMaterial_16 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_16 as THREE.Mesh).geometry}
                  material={materials.Metal1}
                />
              )}
            </group>

            {/* Right Ear Cup */}
            <group position={[1.7, 0, 0]} rotation={[0, 0, -0.157]}>
              {nodes.defaultMaterial_17 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_17 as THREE.Mesh).geometry}
                  material={materials.Color1}
                />
              )}
              {nodes.defaultMaterial_18 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_18 as THREE.Mesh).geometry}
                  material={materials.Metal1}
                  scale={[0.948, 0.965, 0.965]}
                />
              )}
              {nodes.defaultMaterial_19 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_19 as THREE.Mesh).geometry}
                  material={materials.Almo}
                  position={[-0.411, 0, 0]}
                  scale={[0.677, 1, 1]}
                />
              )}
              {nodes.defaultMaterial_20 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_20 as THREE.Mesh).geometry}
                  material={materials.Almo}
                  position={[-0.117, 0, 0]}
                  scale={0.493}
                />
              )}
              {nodes.defaultMaterial_21 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_21 as THREE.Mesh).geometry}
                  material={materials.Color1}
                  position={[0.473, 0.786, 0]}
                  scale={[0.109, 1.572, 0.524]}
                />
              )}
              {nodes.defaultMaterial_22 && (
                <mesh
                  castShadow
                  receiveShadow
                  geometry={(nodes.defaultMaterial_22 as THREE.Mesh).geometry}
                  material={materials.Metal1}
                  position={[0, 1.32, 0]}
                  scale={[0.258, 0.107, 0.258]}
                />
              )}
            </group>

            {/* Headband */}
            {nodes.defaultMaterial && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial as THREE.Mesh).geometry}
                material={materials.Almo}
                position={[0, 3.498, 0]}
                scale={[3.898, 0.219, 0.32]}
              />
            )}
            {nodes.defaultMaterial_1 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_1 as THREE.Mesh).geometry}
                material={materials.Color1}
                position={[0, 4.104, 0]}
                scale={[3.811, 0.735, 0.523]}
              />
            )}
            {nodes.defaultMaterial_2 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_2 as THREE.Mesh).geometry}
                material={materials.Metal1}
                position={[0, 4.104, 0]}
                scale={[3.811, 0.735, 0.523]}
              />
            )}

            {/* Side connectors */}
            {nodes.defaultMaterial_3 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_3 as THREE.Mesh).geometry}
                material={materials.Metal1}
                position={[1.96, 2.391, 0]}
                scale={[0.079, 1.911, 0.223]}
              />
            )}
            {nodes.defaultMaterial_4 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_4 as THREE.Mesh).geometry}
                material={materials.Metal1}
                position={[-1.96, 2.391, 0]}
                rotation={[-Math.PI, 0, -Math.PI]}
                scale={[0.079, 1.911, 0.223]}
              />
            )}

            {/* Edge rings */}
            {nodes.defaultMaterial_5 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_5 as THREE.Mesh).geometry}
                material={materials.Color1}
                position={[1.975, 1.597, 0]}
                rotation={[Math.PI, 0, 0.033]}
                scale={[0.321, 0.301, 0.301]}
              />
            )}
            {nodes.defaultMaterial_6 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_6 as THREE.Mesh).geometry}
                material={materials.Color1}
                position={[-1.975, 1.597, 0]}
                rotation={[0, 0, 3.109]}
                scale={[0.321, 0.301, 0.301]}
              />
            )}

            {/* Extra cushion parts */}
            {nodes.defaultMaterial_7 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_7 as THREE.Mesh).geometry}
                material={materials.Almo}
                position={[2.66, 1.765, 0.071]}
                scale={[0.03, 2.261, 0.03]}
              />
            )}
            {nodes.defaultMaterial_8 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_8 as THREE.Mesh).geometry}
                material={materials.Almo}
                position={[2.66, 1.765, -0.062]}
                scale={[0.03, 2.261, 0.03]}
              />
            )}
            {nodes.defaultMaterial_9 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_9 as THREE.Mesh).geometry}
                material={materials.Almo}
                position={[-2.622, 1.765, 0.037]}
                rotation={[-Math.PI, 0, -Math.PI]}
                scale={[0.03, 2.261, 0.03]}
              />
            )}
            {nodes.defaultMaterial_10 && (
              <mesh
                castShadow
                receiveShadow
                geometry={(nodes.defaultMaterial_10 as THREE.Mesh).geometry}
                material={materials.Almo}
                position={[-2.594, 1.765, -0.093]}
                rotation={[-Math.PI, 0, -Math.PI]}
                scale={[0.03, 2.261, 0.03]}
              />
            )}
          </group>
        </group>
      </group>
    </group>
  );
}

// Updated preload path
useGLTF.preload("/models/headphones-model/headphones.gltf");