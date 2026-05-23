"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

export default function SIDRASpeaker() {
  const speakerRef = useRef<THREE.Group>(null);
  const waveformRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (speakerRef.current) {
      speakerRef.current.rotation.y = Math.sin(t * 0.25) * 0.06;
      speakerRef.current.position.y = Math.sin(t * 0.7) * 0.04;
    }

    // Pulsing neon waveform
    if (waveformRef.current) {
      waveformRef.current.children.forEach((child, i) => {
        if (
          child instanceof THREE.Mesh &&
          child.material instanceof THREE.MeshBasicMaterial
        ) {
          const pulse = Math.sin(t * 5.5 + i * 1.5) * 0.3 + 0.75;
          child.material.opacity = pulse;
        }
      });
    }
  });

  return (
    <group>
      <Float speed={1.8} floatIntensity={0.15} rotationIntensity={0.08}>
        <group ref={speakerRef} rotation={[Math.PI * -0.5, 0, 0]}>
          {" "}
          {/* ← Fixed orientation */}
          {/* Main Outer Metallic Frame */}
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[1.65, 0.18, 24, 80]} />
            <meshStandardMaterial
              color="#aaaaaa"
              metalness={0.92}
              roughness={0.25}
            />
          </mesh>
          {/* Glass Dome Cover */}
          <mesh position={[0, 0, 0.12]}>
            <sphereGeometry
              args={[1.48, 64, 64, 0, Math.PI * 2, 0, Math.PI * 0.68]}
            />
            <meshPhysicalMaterial
              color="#aaccff"
              metalness={0.05}
              roughness={0}
              transmission={0.75}
              thickness={0.4}
              envMapIntensity={0.8}
            />
          </mesh>
          {/* Inner Dark Housing */}
          <mesh position={[0, 0, 0.08]}>
            <torusGeometry args={[1.32, 0.13, 20, 80]} />
            <meshStandardMaterial
              color="#1a1a1a"
              metalness={0.85}
              roughness={0.35}
            />
          </mesh>
          {/* === Central Glowing Speaker === */}
          <group position={[0, 0, 0.25]}>
            {/* Purple Backing */}
            <mesh>
              <circleGeometry args={[1.18]} />
              <meshBasicMaterial
                color="#4c1d95"
                transparent
                opacity={0.85}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Concentric Glowing Rings */}
            {[1.08, 0.88, 0.68, 0.45].map((radius, i) => (
              <mesh key={i} position={[0, 0, 0.03 + i * 0.008]}>
                <torusGeometry args={[radius, 0.022, 8, 72]} />
                <meshBasicMaterial
                  color="#c026d3"
                  transparent
                  opacity={0.75}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            ))}

            {/* Neon Waveform (Heartbeat) */}
            <group ref={waveformRef}>
              <mesh position={[0, 0, 0.12]}>
                <ringGeometry args={[0.08, 1.2, 120]} />
                <meshBasicMaterial
                  color="#ff00ff"
                  transparent
                  opacity={0.9}
                  blending={THREE.AdditiveBlending}
                  side={THREE.DoubleSide}
                />
              </mesh>

              {/* Bright horizontal energy line */}
              <mesh position={[0, 0, 0.13]}>
                <planeGeometry args={[2.5, 0.055]} />
                <meshBasicMaterial
                  color="#ff22ff"
                  transparent
                  opacity={0.85}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            </group>

            {/* Center Core */}
            <mesh position={[0, 0, 0.18]}>
              <cylinderGeometry args={[0.13, 0.13, 0.1, 32]} />
              <meshStandardMaterial
                color="#111111"
                metalness={0.95}
                roughness={0.2}
              />
            </mesh>
          </group>
          {/* Top Logo Plate */}
          <mesh position={[0, 1.45, 0]} rotation={[0.25, 0, 0]}>
            <planeGeometry args={[0.65, 0.2]} />
            <meshStandardMaterial
              color="#0f0f0f"
              metalness={0.9}
              roughness={0.3}
            />
          </mesh>
          {/* "SIDRA" glowing text simulation */}
          <mesh position={[0, 1.45, 0.05]} rotation={[0.25, 0, 0]}>
            <planeGeometry args={[0.4, 0.08]} />
            <meshBasicMaterial color="#ff00ff" transparent opacity={0.85} />
          </mesh>
          {/* Base Stand */}
          <mesh position={[0, -1.65, 0]}>
            <cylinderGeometry args={[0.48, 0.7, 0.45, 48]} />
            <meshStandardMaterial
              color="#444444"
              metalness={0.8}
              roughness={0.4}
            />
          </mesh>
          {/* Bottom X Logo */}
          <mesh position={[0, -1.9, 0.15]} rotation={[0.4, 0, 0]}>
            <planeGeometry args={[0.38, 0.38]} />
            <meshBasicMaterial color="#eeeeee" transparent opacity={0.7} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
