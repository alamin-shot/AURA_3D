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
  const svgNoise = `url("data:image/svg+xml,%3Csvg viewBox='0 0 150 150' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

  return (
    <div
      className={cn("pointer-events-none select-none animate-noise", className)}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9,
        mixBlendMode: blendMode as React.CSSProperties["mixBlendMode"],
        backgroundImage: svgNoise,
        backgroundRepeat: "repeat",
        opacity,
      }}
    />
  );
}
