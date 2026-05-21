import { cn } from "@/lib/utils";
import HeroBackground from "./hero-background";
import HeroTitle from "./hero-title";
import HeroCTA from "./hero-cta";
import HeroScrollIndicator from "./hero-scroll-indicator";

/**
 * SERVER COMPONENT — hero section shell.
 * No hooks needed here:
 *  - ctaRef removed (HeroCTA owns its own fallback ref internally)
 *  - handleTitleComplete removed (was empty; HeroTitle self-manages)
 * All animation is delegated to CLIENT leaf components.
 */
export default function HeroSection() {
  return (
    <section
      id="hero"
      className={cn(
        "relative min-h-screen flex flex-col items-center justify-center",
        "overflow-hidden bg-[var(--bg)]",
      )}
      aria-label="Hero — AURA Audio"
    >
      {/* Three.js background — lazy-loaded CLIENT component */}
      <HeroBackground className="absolute inset-0 z-0" />

      {/* Static decorative grid — pure CSS, no JS */}
      <div
        className="absolute inset-0 z-[1] bg-grid opacity-20"
        aria-hidden="true"
      />

      {/* Content stack */}
      <div
        className={cn(
          "relative z-10 container-aura",
          "flex flex-col items-center text-center",
          "pt-28 pb-36",
        )}
      >
        {/* CLIENT: GSAP SplitText title animation */}
        <HeroTitle />

        {/* CLIENT: Framer Motion + magnetic CTA buttons */}
        <HeroCTA />

        {/* SERVER: pure static metrics strip */}
        <LiveMetrics />
      </div>

      {/* CLIENT: Framer Motion scroll indicator */}
      <HeroScrollIndicator />

      {/* Static bottom horizontal rule */}
      <div
        className="absolute bottom-0 inset-x-0 z-10 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand-primary), transparent)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}

/**
 * SERVER — pure static spec strip.
 * No animation hooks — AnimatedSection client component is intentionally
 * NOT used here because this is below the fold threshold and renders
 * instantly as part of the server HTML.
 */
function LiveMetrics() {
  const metrics = [
    { label: "Latency", value: "0.2ms", color: "text-brand-primary" },
    { label: "Freq Range", value: "40kHz", color: "text-brand-plasma" },
    { label: "Battery", value: "48h", color: "text-brand-secondary" },
    { label: "ANC", value: "99%", color: "text-brand-accent" },
  ] as const;

  return (
    <div
      className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
      aria-label="Key specifications"
    >
      {metrics.map((m, i) => (
        <div key={m.label} className="flex items-center gap-2">
          {i > 0 && (
            <span
              className="hidden sm:block w-px h-4 bg-[var(--border-strong)]"
              aria-hidden="true"
            />
          )}
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
            {m.label}
          </span>
          <span className={cn("text-sm font-mono font-medium", m.color)}>
            {m.value}
          </span>
        </div>
      ))}
    </div>
  );
}
