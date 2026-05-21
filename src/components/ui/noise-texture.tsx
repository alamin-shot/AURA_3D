import { cn } from "@/lib/utils";

interface NoiseTextureProps {
  className?: string;
  opacity?: number;
  blendMode?: string;
}

/**
 * SERVER COMPONENT — a fixed, animated SVG noise overlay.
 * No hooks, no browser APIs. Pure declarative JSX.
 * Pointer events disabled — purely decorative film grain.
 */
export default function NoiseTexture({
  className,
  opacity = 0.028,
  blendMode = "overlay",
}: NoiseTextureProps) {
  return (
    <div
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9,
        mixBlendMode: blendMode as React.CSSProperties["mixBlendMode"],
      }}
    >
      <svg
        className="animate-noise w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity }}
      >
        <filter id="aura-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#aura-noise)" />
      </svg>
    </div>
  );
}
