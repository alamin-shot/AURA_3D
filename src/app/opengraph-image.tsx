import { ImageResponse } from "next/og";
import { BRAND } from "@/config/brand";

export const runtime = "edge";
export const alt = `${BRAND.name} — ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * SERVER (Edge) — generates the Open Graph image at build time.
 * Accessible at /opengraph-image.png automatically by Next.js.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#080810",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(121,40,202,0.25) 0%, transparent 70%)",
        }}
      />

      {/* Grid lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,245,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Wordmark */}
      <div
        style={{
          fontSize: 120,
          fontWeight: 800,
          letterSpacing: "0.2em",
          color: "#ffffff",
          marginBottom: 16,
          position: "relative",
          display: "flex",
        }}
      >
        {BRAND.name}
        <span style={{ color: "#00f5d4" }}>.</span>
      </div>

      {/* Tagline */}
      <div
        style={{
          fontSize: 24,
          letterSpacing: "0.25em",
          color: "#00f5d4",
          textTransform: "uppercase",
          position: "relative",
        }}
      >
        {BRAND.tagline}
      </div>

      {/* Bottom accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "10%",
          right: "10%",
          height: 2,
          background:
            "linear-gradient(90deg, transparent, #00f5d4, transparent)",
        }}
      />
    </div>,
    { ...size },
  );
}
