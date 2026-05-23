"use client";

import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { JSX } from "react";

type GLTFResult = {
  nodes: Record<string, THREE.Mesh>;
  materials: Record<string, THREE.MeshStandardMaterial>;
};

export default function NeonHeadphones(props: JSX.IntrinsicElements["group"]) {
  const { nodes, materials } = useGLTF("/models/headphones.gltf") as unknown as GLTFResult;

  // Premium Cyberpunk procedural materials (removing invalid 8-character RGBA hex codes)
  if (materials) {
    // Color1 → Cyberpunk Vibrant Teal Body
    if (materials.Color1) {
      materials.Color1.color.set("#03b9a1");
      materials.Color1.metalness = 0.8;
      materials.Color1.roughness = 0.3;
      materials.Color1.emissive?.set("#000000");
      materials.Color1.emissiveIntensity = 0.0;
      // Strip textures to ensure pure procedural rendering
      materials.Color1.map = null;
      materials.Color1.normalMap = null;
      materials.Color1.roughnessMap = null;
      materials.Color1.metalnessMap = null;
      materials.Color1.aoMap = null;
    }

    // Metal1 → Deep Cybernetic Cyan-Black Metallic Accent
    if (materials.Metal1) {
      materials.Metal1.color.set("#01242b");
      materials.Metal1.metalness = 0.8;
      materials.Metal1.roughness = 0.3;
      materials.Metal1.emissive?.set("#000000");
      materials.Metal1.emissiveIntensity = 0.0;
      // Strip textures to ensure pure procedural rendering
      materials.Metal1.map = null;
      materials.Metal1.normalMap = null;
      materials.Metal1.roughnessMap = null;
      materials.Metal1.metalnessMap = null;
      materials.Metal1.aoMap = null;
    }

    // Almo → Cyber-Carbon Soft Matte Blue Cushions
    if (materials.Almo) {
      materials.Almo.color.set("#192230");
      materials.Almo.metalness = 0.0;
      materials.Almo.roughness = 0.95;
      materials.Almo.emissive?.set("#000000");
      materials.Almo.emissiveIntensity = 0.0;
      // Strip textures to ensure pure procedural rendering
      materials.Almo.map = null;
      materials.Almo.normalMap = null;
      materials.Almo.roughnessMap = null;
      materials.Almo.metalnessMap = null;
      materials.Almo.aoMap = null;
    }
  }

  // 1. Neon Cyan/Teal material for edge parts & side connectors
  const neonCyan = new THREE.MeshStandardMaterial({
    color: "#064547",
    emissive: new THREE.Color("#13898d"),
    emissiveIntensity: 5.0,
    roughness: 0.1,
    metalness: 0.2,
    toneMapped: false,
  });

  // 2. Neon Magenta/Pink material for Ear Cup glowing accents (creating ultimate cyberpunk contrast)
  const neonMagenta = new THREE.MeshStandardMaterial({
    color: "#ff007f",
    emissive: new THREE.Color("#ff007f"),
    emissiveIntensity: 5.5,
    roughness: 0.05,
    metalness: 0.15,
    toneMapped: false,
  });

  // Apply Neon Cyan to side connectors & edge rings
  const cyanNodeNames = [
    "defaultMaterial_3",
    "defaultMaterial_4",
    "defaultMaterial_5",
    "defaultMaterial_6",
  ];

  cyanNodeNames.forEach((name) => {
    if (nodes?.[name]) {
      nodes[name].material = neonCyan;
    }
  });

  // Apply Neon Magenta to Ear Cup accent rings (defaultMaterial_15, 16, 21, 22)
  const magentaNodeNames = [
    "defaultMaterial_15",
    "defaultMaterial_16",
    "defaultMaterial_21",
    "defaultMaterial_22",
  ];

  magentaNodeNames.forEach((name) => {
    if (nodes?.[name]) {
      nodes[name].material = neonMagenta;
    }
  });

  const n = nodes;

  return (
    <group {...props} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          {/* Left Ear Cup */}
          <group position={[-1.7, 0, 0]} rotation={[0, 0, 0.157]}>
            {n.defaultMaterial_11?.geometry && <mesh geometry={n.defaultMaterial_11.geometry} material={materials?.Color1} />}
            {n.defaultMaterial_12?.geometry && <mesh geometry={n.defaultMaterial_12.geometry} material={materials?.Metal1} />}
            {n.defaultMaterial_13?.geometry && <mesh geometry={n.defaultMaterial_13.geometry} material={materials?.Almo} rotation={[4.893, 0, 0]} />}
            {n.defaultMaterial_14?.geometry && <mesh geometry={n.defaultMaterial_14.geometry} material={materials?.Almo} />}
            {n.defaultMaterial_15?.geometry && <mesh geometry={n.defaultMaterial_15.geometry} material={neonMagenta} />}
            {n.defaultMaterial_16?.geometry && <mesh geometry={n.defaultMaterial_16.geometry} material={neonMagenta} />}
          </group>

          {/* Right Ear Cup */}
          <group position={[1.7, 0, 0]} rotation={[0, 0, -0.157]}>
            {n.defaultMaterial_17?.geometry && <mesh geometry={n.defaultMaterial_17.geometry} material={materials?.Color1} />}
            {n.defaultMaterial_18?.geometry && <mesh geometry={n.defaultMaterial_18.geometry} material={materials?.Metal1} scale={[0.948, 0.965, 0.965]} />}
            {n.defaultMaterial_19?.geometry && <mesh geometry={n.defaultMaterial_19.geometry} material={materials?.Almo} position={[-0.411, 0, 0]} scale={[0.677, 1, 1]} />}
            {n.defaultMaterial_20?.geometry && <mesh geometry={n.defaultMaterial_20.geometry} material={materials?.Almo} position={[-0.117, 0, 0]} scale={0.493} />}
            {n.defaultMaterial_21?.geometry && <mesh geometry={n.defaultMaterial_21.geometry} material={neonMagenta} position={[0.473, 0.786, 0]} scale={[0.109, 1.572, 0.524]} />}
            {n.defaultMaterial_22?.geometry && <mesh geometry={n.defaultMaterial_22.geometry} material={neonMagenta} position={[0, 1.32, 0]} scale={[0.258, 0.107, 0.258]} />}
          </group>

          {/* Headband */}
          {n.defaultMaterial?.geometry && <mesh geometry={n.defaultMaterial.geometry} material={materials?.Almo} position={[0, 3.498, 0]} scale={[3.898, 0.219, 0.32]} />}
          {n.defaultMaterial_1?.geometry && <mesh geometry={n.defaultMaterial_1.geometry} material={materials?.Color1} position={[0, 4.104, 0]} scale={[3.811, 0.735, 0.523]} />}
          {n.defaultMaterial_2?.geometry && <mesh geometry={n.defaultMaterial_2.geometry} material={materials?.Metal1} position={[0, 4.104, 0]} scale={[3.811, 0.735, 0.523]} />}

          {/* Side connectors — NEON CYAN */}
          {n.defaultMaterial_3?.geometry && <mesh geometry={n.defaultMaterial_3.geometry} material={neonCyan} position={[1.96, 2.391, 0]} scale={[0.079, 1.911, 0.223]} />}
          {n.defaultMaterial_4?.geometry && <mesh geometry={n.defaultMaterial_4.geometry} material={neonCyan} position={[-1.96, 2.391, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[0.079, 1.911, 0.223]} />}

          {/* Edge rings — NEON CYAN */}
          {n.defaultMaterial_5?.geometry && <mesh geometry={n.defaultMaterial_5.geometry} material={neonCyan} position={[1.975, 1.597, 0]} rotation={[Math.PI, 0, 0.033]} scale={[0.321, 0.301, 0.301]} />}
          {n.defaultMaterial_6?.geometry && <mesh geometry={n.defaultMaterial_6.geometry} material={neonCyan} position={[-1.975, 1.597, 0]} rotation={[0, 0, 3.109]} scale={[0.321, 0.301, 0.301]} />}
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/models/headphones.gltf");
