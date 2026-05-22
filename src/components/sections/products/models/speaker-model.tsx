"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import {
  createMetal,
  createBrushedMetal,
  createSilver,
  createGlow,
  createNeonGlow,
  createDarkMetal,
  createGlass,
  createFabric,
} from "./material-presets";

export default function SpeakerModel({ color }: { color: string }) {
  const bodyRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const rippleGroup = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (bodyRef.current) {
      bodyRef.current.rotation.y += 0.0018;
      // Levitation float
      bodyRef.current.position.y = Math.sin(t * 0.8) * 0.04;
    }
    // Rotating equatorial ring
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.004;
    }
    // Ripples
    if (rippleGroup.current) {
      rippleGroup.current.children.forEach((child, i) => {
        const scale = 0.5 + ((t * 0.3 + i * 0.4) % 1.5);
        child.scale.setScalar(scale);
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        if (mat && !Array.isArray(mat)) {
          mat.opacity = 1 - scale / 2;
        }
      });
    }
  });

  return (
    <group>
      <Float speed={0.5} floatIntensity={0.15}>
        <group ref={bodyRef}>
          {/* Main sphere – brushed aluminum, cut with equatorial gap */}
          <mesh position={[0, 0.35, 0]}>
            <sphereGeometry
              args={[1.15, 64, 64, 0, Math.PI * 2, 0, Math.PI * 0.45]}
            />
            <primitive
              object={createBrushedMetal("#c8c8d8")}
              attach="material"
            />
          </mesh>
          <mesh position={[0, -0.35, 0]}>
            <sphereGeometry
              args={[1.15, 64, 64, Math.PI * 0.45, Math.PI * 0.55]}
            />
            <primitive
              object={createBrushedMetal("#c8c8d8")}
              attach="material"
            />
          </mesh>

          {/* Equatorial gap glow */}
          <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.15, 0.03, 16, 80]} />
            <primitive object={createNeonGlow(color, 2.5)} attach="material" />
          </mesh>

          {/* Transparent core dome – top section */}
          <mesh position={[0, 0.6, 0]}>
            <sphereGeometry
              args={[1.0, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.25]}
            />
            <primitive object={createGlass()} attach="material" />
          </mesh>

          {/* Internal glowing crystal */}
          <mesh position={[0, 0.55, 0]}>
            <octahedronGeometry args={[0.25, 0]} />
            <primitive object={createNeonGlow(color, 2.0)} attach="material" />
          </mesh>

          {/* Surface wireframe hex grid – fresnel effect (simplified) */}
          <mesh>
            <sphereGeometry args={[1.155, 36, 36]} />
            <meshBasicMaterial
              color={color}
              wireframe
              opacity={0.06}
              transparent
            />
          </mesh>

          {/* Top driver plate */}
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.68, 0.72, 0.28, 48]} />
            <primitive object={createDarkMetal()} attach="material" />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <torusGeometry args={[0.71, 0.03, 16, 52]} />
            <primitive object={createSilver()} attach="material" />
          </mesh>

          {/* Woofer */}
          <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.58, 0.32, 48, 1, true]} />
            <primitive object={createFabric()} attach="material" />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <sphereGeometry
              args={[0.12, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]}
            />
            <primitive object={createMetal("#8888a0", 0.1)} attach="material" />
          </mesh>

          {/* Tweeter */}
          <mesh position={[0, 1.02, 0]}>
            <sphereGeometry
              args={[0.22, 36, 36, 0, Math.PI * 2, 0, Math.PI * 0.42]}
            />
            <primitive object={createGlow(color, 1.2)} attach="material" />
          </mesh>
          {([0, 30, 60, 90, 120, 150] as const).map((deg) => (
            <mesh
              key={deg}
              position={[0, 1.0, 0]}
              rotation={[0, THREE.MathUtils.degToRad(deg), 0]}
            >
              <boxGeometry args={[0.42, 0.012, 0.007]} />
              <primitive object={createSilver()} attach="material" />
            </mesh>
          ))}

          {/* Sound ripple rings (animated from woofer) */}
          <group ref={rippleGroup}>
            {[0, 0.15, 0.3, 0.45].map((_, i) => (
              <mesh
                key={`ripple-${i}`}
                position={[0, 0.5, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <torusGeometry args={[0.6, 0.01, 8, 64]} />
                <meshBasicMaterial
                  color={color}
                  opacity={0.4}
                  transparent
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            ))}
          </group>

          {/* Side radiators */}
          {([0, Math.PI] as const).map((angle, i) => (
            <group key={i} rotation={[0, angle, 0]}>
              <mesh position={[1.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.28, 0.28, 0.07, 36]} />
                <primitive object={createFabric()} attach="material" />
              </mesh>
              <mesh position={[1.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <torusGeometry args={[0.29, 0.018, 8, 36]} />
                <primitive object={createGlow(color, 0.6)} attach="material" />
              </mesh>
            </group>
          ))}

          {/* Rotating equatorial ring */}
          <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.18, 0.025, 12, 100]} />
            <primitive object={createSilver()} attach="material" />
          </mesh>
          {/* Tick marks on ring */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i / 24) * Math.PI * 2;
            return (
              <mesh
                key={`tick-${i}`}
                position={[Math.cos(angle) * 1.18, 0, Math.sin(angle) * 1.18]}
                rotation={[0, angle, 0]}
              >
                <boxGeometry args={[0.01, 0.01, 0.04]} />
                <primitive object={createDarkMetal()} attach="material" />
              </mesh>
            );
          })}

          {/* Levitation base */}
          <mesh position={[0, -1.05, 0]}>
            <cylinderGeometry args={[0.85, 0.9, 0.2, 48]} />
            <primitive object={createDarkMetal()} attach="material" />
          </mesh>
          {/* Levitation energy field */}
          <mesh position={[0, -0.95, 0]}>
            <torusGeometry args={[0.75, 0.04, 16, 64]} />
            <meshBasicMaterial
              color={color}
              opacity={0.5}
              transparent
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {/* Vertical light pillars */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh
                key={`pillar-${i}`}
                position={[
                  Math.cos(angle) * 0.65,
                  -0.85,
                  Math.sin(angle) * 0.65,
                ]}
              >
                <cylinderGeometry args={[0.015, 0.015, 0.3, 6]} />
                <meshBasicMaterial
                  color={color}
                  opacity={0.4}
                  transparent
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            );
          })}

          {/* Feet */}
          {([0, 120, 240] as const).map((deg) => (
            <mesh
              key={deg}
              position={[
                Math.cos(THREE.MathUtils.degToRad(deg)) * 0.7,
                -1.15,
                Math.sin(THREE.MathUtils.degToRad(deg)) * 0.7,
              ]}
            >
              <cylinderGeometry args={[0.062, 0.075, 0.085, 16]} />
              <primitive object={createSilver()} attach="material" />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}
