import { cn } from "@/lib/utils";
import HeroBackground from "./hero-background";
import HeroTitle from "./hero-title";
import HeroCTA from "./hero-cta";
import HeroScrollIndicator from "./hero-scroll-indicator";
import { HERO_METRICS } from "@/config/hero_config/hero";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[var(--bg)]"
      aria-label="Hero — AURA Audio"
    >
      <HeroBackground className="absolute inset-0 z-0" />

      <div
        className="absolute inset-0 z-[1] bg-grid opacity-20"
        aria-hidden="true"
      />

      <div className="relative z-10 container-aura flex flex-col items-center text-center pt-28 pb-36">
        <HeroTitle />
        <HeroCTA />

        <div
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          aria-label="Key specifications"
        >
          {HERO_METRICS.map((m, i) => (
            <div key={m.label} className="flex items-center gap-2">
              {i > 0 && (
                <span
                  className="hidden sm:block w-px h-4 bg-[var(--border)]"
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
      </div>

      <HeroScrollIndicator />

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
