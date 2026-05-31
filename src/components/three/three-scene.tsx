"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils";
import type { ThreeSceneProps } from "@/types";

/**
 * ThreeScene — base canvas wrapper for all Three.js scenes.
 * Lazy-loaded via dynamic import at the call site for performance.
 *
 * @example
 * const ThreeScene = dynamic(() => import('@/components/three/three-scene'), { ssr: false })
 * <ThreeScene camera={{ position: [0, 0, 5] }}>
 *   <ParticleField />
 * </ThreeScene>
 */
export default function ThreeScene({
  children,
  className,
  camera = { position: [0, 0, 5], fov: 60 },
  dpr = [1, 2],
  frameloop = "always",
}: ThreeSceneProps) {
  return (
    <div className={cn("w-full h-full", className)} aria-hidden="true">
      <Canvas
        dpr={dpr}
        frameloop={frameloop}
        camera={{
          position: camera.position,
          fov: camera.fov ?? 60,
          near: 0.1,
          far: 1000,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          preserveDrawingBuffer: false,
        }}
        performance={{ min: 0.5 }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
