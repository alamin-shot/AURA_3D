"use client";

import AnimatedSection from "@/components/animations/animated-section";
import TextReveal from "@/components/animations/text-reveal";
import MorphingSVG from "@/components/animations/morphing-svg";
import MagneticButton from "@/components/ui/magnetic-button";
import { BLOB_PATHS, ABOUT_BODY_COPY } from "@/config/about_config/about-story";

export default function AboutStory() {
  return (
    <div className="flex flex-col justify-center">
      <AnimatedSection animation="fadeUp">
        <div className="flex items-center gap-3 mb-6">
          <span
            className="w-8 h-px bg-brand-primary opacity-60"
            aria-hidden="true"
          />
          <span className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary">
            The Science of Sound
          </span>
        </div>
      </AnimatedSection>

      <div className="mb-8 overflow-hidden">
        <TextReveal
          text="Engineered for the Infinite Age"
          type="words"
          stagger={0.05}
          className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight text-[var(--text-primary)]"
          as="h2"
        />
      </div>

      {ABOUT_BODY_COPY.map((text, i) => (
        <AnimatedSection
          key={i}
          animation="fadeUp"
          delay={i * 0.14}
          className="mb-5"
        >
          <p className="text-[var(--text-secondary)] leading-loose text-base">
            {text}
          </p>
        </AnimatedSection>
      ))}

      <AnimatedSection animation="fadeUp" delay={0.28} className="mt-6">
        <MagneticButton
          variant="outline"
          size="md"
          href="#technology"
          as="a"
          strength={0.25}
        >
          Our Technology
          <span aria-hidden="true">→</span>
        </MagneticButton>
      </AnimatedSection>

      <div
        className="mt-14 w-32 h-32 text-brand-plasma opacity-10 hidden lg:block"
        aria-hidden="true"
      >
        <MorphingSVG
          paths={[...BLOB_PATHS]}
          trigger="auto"
          duration={3.5}
          fill="currentColor"
          viewBox="-100 -100 200 200"
        />
      </div>
    </div>
  );
}
