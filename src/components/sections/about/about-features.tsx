"use client";

import AnimatedSection from "@/components/animations/animated-section";
import AboutFeatureCard from "@/components/ui/cards/about-feature-card";
import { ABOUT_FEATURES } from "@/config/about_config/about-features";

export default function AboutFeatures() {
  return (
    <div>
      <AnimatedSection
        animation="fadeUp"
        className="mb-12 flex items-center gap-4"
      >
        <span
          className="h-px w-16 bg-brand-primary opacity-40"
          aria-hidden="true"
        />
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--text-muted)]">
          Core Technologies
        </span>
        <span className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {ABOUT_FEATURES.map((feature, i) => (
          <AnimatedSection
            key={feature.number}
            animation="fadeUp"
            delay={i * 0.09}
          >
            <AboutFeatureCard feature={feature} />
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
