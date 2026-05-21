import FeatureScroll from "./feature-scroll";


const FEATURES = [
  {
    number: "01",
    label: "Neural ANC",
    title: "Active Noise Cancellation that thinks.",
    body: "Our on-device neural network samples your environment 50,000 times per second and sculpts a silence profile unique to your ear anatomy — not a preset. Not a filter. A living acoustic model.",
    metric: "99%",
    metricLabel: "Noise Elimination",
    color: "#00f5d4",
    accent: "rgba(0,245,212,0.06)",
  },
  {
    number: "02",
    label: "Spatial Audio",
    title: "360° holographic sound fields.",
    body: "AURA's Spatial Audio Matrix places sounds in three-dimensional space with centimetre precision. Close your eyes. You are in the room where the music was recorded.",
    metric: "360°",
    metricLabel: "Field Coverage",
    color: "#7928ca",
    accent: "rgba(121,40,202,0.06)",
  },
  {
    number: "03",
    label: "Quantum Drivers",
    title: "A frequency range beyond human perception.",
    body: "Our proprietary planar-magnetic drivers reach 40kHz — well beyond 20kHz human hearing. Why? Because the overtones above that threshold still shape how you perceive depth and warmth.",
    metric: "40kHz",
    metricLabel: "Frequency Response",
    color: "#ff006e",
    accent: "rgba(255,0,110,0.06)",
  },
  {
    number: "04",
    label: "Biometric Sync",
    title: "Music that breathes with you.",
    body: "PULSE earbuds read your heart rate, electrodermal activity, and micro-temperature shifts to modulate EQ, tempo, and spatial width in real time. Your emotional state becomes part of the mix.",
    metric: "0.2ms",
    metricLabel: "Response Latency",
    color: "#f8c200",
    accent: "rgba(248,194,0,0.06)",
  },
] as const;

/**
 * SERVER COMPONENT — passes static feature data as serialisable
 * props to the client scroll-animation component.
 */
export default function FeaturesSection() {
  return (
    <section
      id="technology"
      className="relative bg-[var(--bg-secondary)] overflow-hidden"
      aria-label="Our technology"
    >
      {/* Static top border gradient */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand-primary), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Static bottom border gradient */}
      <div
        className="absolute bottom-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand-plasma), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Label pinned to left edge on large screens */}
      <div
        className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 items-center gap-3"
        aria-hidden="true"
      >
        <span
          className="font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--text-muted)]"
          style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
        >
          Technology Deep-Dive
        </span>
        <span className="w-px h-20 bg-[var(--border)]" />
      </div>

      {/* Client scroll animation — owns all GSAP pinning */}
      <FeatureScroll features={[...FEATURES]} />
    </section>
  );
}
