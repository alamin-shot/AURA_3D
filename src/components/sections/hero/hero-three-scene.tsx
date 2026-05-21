"use client";

import ThreeScene from "@/components/three/three-scene";
import ParticleField from "@/components/three/particle-field";
import AudioRings from "@/components/three/audio-rings";
import FloatingObject from "@/components/three/floating-object";
import EnvironmentSetup from "@/components/three/environment-setup";

/**
 * HeroThreeScene — the actual R3F Canvas + scene graph.
 * Kept in its own file so it can be dynamically imported
 * from HeroBackground with { ssr: false }.
 */
export default function HeroThreeScene() {
  return (
    <ThreeScene
      className="w-full h-full"
      camera={{ position: [0, 0, 6.5], fov: 52 }}
      dpr={[1, 1.5]}
    >
      {/* Lights, fog, star field */}
      <EnvironmentSetup
        showStars
        starCount={2800}
        ambientIntensity={0.25}
        pointLightColor="#00f5d4"
        pointLightIntensity={1.8}
      />

      {/* Vortex particle field — fills the whole scene */}
      <ParticleField
        count={2200}
        colors={["#00f5d4", "#7928ca", "#ff006e", "#ffffff"]}
        movementPattern="vortex"
        size={0.016}
        spread={8}
        speed={0.22}
      />

      {/* Concentric audio rings — centre focal element */}
      <AudioRings count={7} color="#00f5d4" spread={0.55} speed={0.5} />

      {/* Floating distorted sphere — offset right */}
      <FloatingObject
        shape="sphere"
        color="#00f5d4"
        emissive="#002a22"
        position={[2.8, 0.2, -1]}
        scale={1.5}
        rotationSpeed={0.3}
        distort={0.45}
        floatAmplitude={0.4}
        floatSpeed={1}
      />

      {/* Secondary accent sphere — offset left, purple */}
      <FloatingObject
        shape="sphere"
        color="#7928ca"
        emissive="#1a0033"
        position={[-3.2, -0.5, -2]}
        scale={0.9}
        rotationSpeed={0.5}
        distort={0.6}
        floatAmplitude={0.3}
        floatSpeed={1.4}
        wireframe={false}
      />

      {/* Torus accent — top-left */}
      <FloatingObject
        shape="torus"
        color="#ff006e"
        emissive="#330011"
        position={[-1.5, 2.2, -3]}
        scale={0.6}
        rotationSpeed={0.7}
        distort={0.2}
        floatAmplitude={0.5}
        floatSpeed={0.8}
        wireframe
      />
    </ThreeScene>
  );
}
