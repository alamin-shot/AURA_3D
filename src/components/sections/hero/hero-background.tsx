"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

// Lazy-load the entire Three.js canvas — never SSR'd
const HeroThreeScene = dynamic(() => import("./hero-three-scene"), {
  ssr: false,
  loading: () => null,
});

interface HeroBackgroundProps {
  className?: string;
}

/**
 * HeroBackground — stacks the Three.js scene behind multiple
 * gradient overlays that ensure text legibility and create depth.
 *
 * Layer order (bottom → top):
 *  0. Three.js canvas
 *  1. Radial centre darkener
 *  2. Bottom-to-top fade (blends into page)
 *  3. Top edge vignette
 *  4. Scan line sweep
 *  5. HUD corner decorations
 */
export default function HeroBackground({ className }: HeroBackgroundProps) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {/* ── Three.js scene ───────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <HeroThreeScene />
      </div>

      {/* ── Radial centre vignette (text readability) ── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, rgba(8,8,16,0.55) 65%, rgba(8,8,16,0.85) 100%)",
        }}
      />

      {/* ── Bottom fade → page bg ─────────────────────── */}
      <div
        className="absolute inset-x-0 bottom-0 h-64 z-[2]"
        style={{
          background: "linear-gradient(to top, var(--bg) 0%, transparent 100%)",
        }}
      />

      {/* ── Top vignette ──────────────────────────────── */}
      <div
        className="absolute inset-x-0 top-0 h-40 z-[2]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,8,16,0.6) 0%, transparent 100%)",
        }}
      />

      {/* ── Subtle moving colour wash ─────────────────── */}
      <div
        className="absolute inset-0 z-[1] opacity-15 animate-gradient-shift"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 80% at 20% 40%, #7928ca 0%, transparent 60%), radial-gradient(ellipse 40% 60% at 80% 70%, #ff006e 0%, transparent 60%)",
          backgroundSize: "200% 200%",
        }}
      />

      {/* ── Scan line sweep ──────────────────────────── */}
      <div
        className="absolute inset-x-0 z-[3] h-[2px] animate-scan opacity-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand-primary), transparent)",
        }}
      />

      {/* ── HUD corner decorations ────────────────────── */}
      <HUDCorners />
    </div>
  );
}

/** Sci-fi corner bracket decorations */
function HUDCorners() {
  const size = 24;
  const thick = 1.5;
  const color = "var(--brand-primary)";

  const corner = (position: "tl" | "tr" | "bl" | "br") => {
    const isTop = position.startsWith("t");
    const isLeft = position.endsWith("l");

    return (
      <div
        key={position}
        className="absolute w-10 h-10 z-[4] opacity-50"
        style={{
          top: isTop ? "1.5rem" : "auto",
          bottom: !isTop ? "1.5rem" : "auto",
          left: isLeft ? "1.5rem" : "auto",
          right: !isLeft ? "1.5rem" : "auto",
        }}
      >
        {/* Vertical arm */}
        <span
          style={{
            position: "absolute",
            width: thick,
            height: size,
            background: color,
            top: isTop ? 0 : "auto",
            bottom: !isTop ? 0 : "auto",
            left: isLeft ? 0 : "auto",
            right: !isLeft ? 0 : "auto",
          }}
        />
        {/* Horizontal arm */}
        <span
          style={{
            position: "absolute",
            width: size,
            height: thick,
            background: color,
            top: isTop ? 0 : "auto",
            bottom: !isTop ? 0 : "auto",
            left: isLeft ? 0 : "auto",
            right: !isLeft ? 0 : "auto",
          }}
        />
      </div>
    );
  };

  return <>{(["tl", "tr", "bl", "br"] as const).map(corner)}</>;
}
