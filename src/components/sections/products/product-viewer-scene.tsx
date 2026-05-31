"use client";

import { Suspense, memo } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { VIEWER_CONFIG } from "@/config/products_config/products";
import GroundGlow from "./models/ground-glow";

const HeadphoneModel = dynamic(() => import("./models/headphone-model"), {
  ssr: false,
});
const SpeakerModel = dynamic(() => import("./models/speaker-model"), {
  ssr: false,
});
const EarbudModel = dynamic(() => import("./models/earbud-model"), {
  ssr: false,
});

interface ProductViewerSceneProps {
  productId: string;
  color: string;
  frameloop?: "always" | "demand" | "never";
}

const ProductViewerScene = memo(function ProductViewerScene({
  productId,
  color,
  frameloop = "always",
}: ProductViewerSceneProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  return (
    <div className="w-full h-full" style={{ background: "transparent" }}>
      <Canvas
        dpr={VIEWER_CONFIG.dpr}
        frameloop={frameloop}
        camera={{
          position: VIEWER_CONFIG.camera.position,
          fov: VIEWER_CONFIG.camera.fov,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isDark ? 1.5 : 1.0,
        }}
        style={{ background: "transparent" }}
      >
        <Environment
          preset="studio"
          background={false}
          environmentIntensity={isDark ? 0.7 : 1.0}
        />

        <ambientLight
          intensity={isDark ? 1.8 : 1.2}
          color={isDark ? "#99aacc" : "#c4cce0"}
        />

        <spotLight
          position={[5, 7, 7]}
          angle={0.42}
          penumbra={0.35}
          intensity={isDark ? 12 : 8}
          color="#ffffff"
          distance={28}
        />

        <spotLight
          position={[-5, 3, -5]}
          angle={0.5}
          penumbra={0.8}
          intensity={isDark ? 5 : 3.5}
          color={color}
          distance={20}
        />

        <pointLight
          position={[0, 7, 1]}
          intensity={isDark ? 4 : 2.5}
          color="#ffffff"
          distance={18}
        />

        <pointLight
          position={[0, -3.5, 4]}
          intensity={isDark ? 2.5 : 1.8}
          color="#aabbee"
          distance={14}
        />

        <pointLight
          position={[0, 1, -6]}
          intensity={isDark ? 3 : 2}
          color={color}
          distance={14}
        />

        <pointLight
          position={[3, 0, 6]}
          intensity={isDark ? 1.5 : 1.0}
          color="#e0e8ff"
          distance={12}
        />

        <fog attach="fog" args={[isDark ? "#04040e" : "#e4e8f2", 10, 24]} />

        <Suspense fallback={null}>
          {productId === "aura-x1" && <HeadphoneModel />}
          {productId === "aura-sphere" && <SpeakerModel />}
          {productId === "aura-pulse" && <EarbudModel color={color} />}

          <ContactShadows
            position={[0, -1.55, 0]}
            opacity={isDark ? 0.55 : 0.35}
            scale={9}
            blur={2.5}
            far={3}
            color={isDark ? "#000020" : "#334466"}
          />

          <GroundGlow color={color} isDark={isDark} />
        </Suspense>

        {/* Move OrbitControls inside Suspense or ensure it's always rendered */}
        <OrbitControls
          enableDamping={VIEWER_CONFIG.orbit.enableDamping}
          dampingFactor={VIEWER_CONFIG.orbit.dampingFactor}
          minDistance={VIEWER_CONFIG.orbit.minDistance}
          maxDistance={VIEWER_CONFIG.orbit.maxDistance}
          maxPolarAngle={VIEWER_CONFIG.orbit.maxPolarAngle}
          autoRotate={false} // Disable autoRotate if models have their own rotation
          autoRotateSpeed={2.0}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
});

export default ProductViewerScene;
