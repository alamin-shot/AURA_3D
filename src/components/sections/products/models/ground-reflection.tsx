"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GroundReflectionProps {
  color: string;
}

export default function GroundReflection({ color }: GroundReflectionProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const accentColor = new THREE.Color(color);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value =
        t;
    }
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.4, 0]}
      receiveShadow
    >
      <planeGeometry args={[8, 8]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uColor: { value: accentColor },
          uTime: { value: 0 },
        }}
        vertexShader={
          /* glsl */ `
          varying vec2 vUv;
          varying vec3 vWorldPos;
          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vWorldPos = worldPos.xyz;
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `
        }
        fragmentShader={
          /* glsl */ `
          varying vec2 vUv;
          varying vec3 vWorldPos;
          uniform vec3 uColor;
          uniform float uTime;
          
          void main() {
            float dist = length(vWorldPos.xz) / 4.0;
            float alpha = smoothstep(1.0, 0.0, dist) * 0.12;
            
            // Subtle pulse wave
            float pulse = sin(dist * 3.0 - uTime * 0.5) * 0.5 + 0.5;
            alpha *= 0.7 + pulse * 0.3;
            
            // Radial falloff
            alpha *= exp(-dist * 1.5);
            
            gl_FragColor = vec4(uColor, alpha);
          }
        `
        }
      />
    </mesh>
  );
}
