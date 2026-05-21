import { BRAND } from "@/config/brand";

/**
 * loading.tsx — Next.js route-level loading boundary.
 * Shown during initial page load before the main layout hydrates.
 */
export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-void"
      role="status"
      aria-label="Loading AURA"
    >
      {/* Wordmark */}
      <p className="font-display text-4xl font-bold tracking-[0.3em] text-white mb-8 animate-pulse">
        {BRAND.name}
        <span className="text-brand-primary">.</span>
      </p>

      {/* Animated rings */}
      <div className="relative w-16 h-16">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute inset-0 rounded-full border border-brand-primary animate-pulse-ring"
            style={{ animationDelay: `${i * 0.35}s` }}
            aria-hidden="true"
          />
        ))}
        <span className="absolute inset-[6px] rounded-full bg-brand-primary/20" />
      </div>

      {/* Tagline */}
      <p className="mt-8 text-xs uppercase tracking-[0.3em] text-brand-primary/60 font-mono">
        {BRAND.tagline}
      </p>
    </div>
  );
}
