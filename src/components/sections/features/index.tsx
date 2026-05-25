import FeatureScroll from "./feature-scroll";
import { FEATURES_DATA } from "@/config/features_config/features";

export default function FeaturesSection() {
  return (
    <section id="technology" className="relative bg-[var(--bg-secondary)] overflow-hidden" aria-label="Our technology">
      <div className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, var(--brand-primary), transparent)" }} aria-hidden="true" />
      <div className="absolute bottom-0 inset-x-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, var(--brand-plasma), transparent)" }} aria-hidden="true" />

      <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 items-center gap-3" aria-hidden="true">
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--text-muted)]"
          style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}>
          Technology Deep-Dive
        </span>
        <span className="w-px h-20 bg-[var(--border)]" />
      </div>

      <FeatureScroll features={[...FEATURES_DATA]} />
    </section>
  );
}