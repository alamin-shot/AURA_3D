"use client";

import ThreeScene from "@/components/three/three-scene";
import ParticleField from "@/components/three/particle-field";
import AudioRings from "@/components/three/audio-rings";
import FloatingObject from "@/components/three/floating-object";
import EnvironmentSetup from "@/components/three/environment-setup";
import { THREE_OBJECTS } from "@/config/hero_config/hero";


export default function HeroThreeScene({
  frameloop = "always",
}: {
  frameloop?: "always" | "demand" | "never";
}) {
  return (
    <ThreeScene
      className="w-full h-full"
      camera={{ position: [0, 0, 6.5], fov: 52 }}
      dpr={[1, 1.5]}
      frameloop={frameloop}
    >
      <EnvironmentSetup
        showStars
        starCount={1200}  // was 2800
        ambientIntensity={0.25}
        pointLightColor="#00f5d4"
        pointLightIntensity={1.8}
      />
      <ParticleField
        count={800}
        colors={["#00f5d4", "#7928ca", "#ff006e", "#ffffff"]}
        movementPattern="vortex"
        size={0.02}
        spread={8}
        speed={0.22}
      />
      <AudioRings count={7} color="#00f5d4" spread={0.55} speed={0.5} />
      {THREE_OBJECTS.map((obj, i) => (
        <FloatingObject key={i} {...obj} />
      ))}
    </ThreeScene>
  );
}
