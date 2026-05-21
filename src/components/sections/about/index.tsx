"use client";

import AnimatedSection from "@/components/animations/animated-section";
import TextReveal from "@/components/animations/text-reveal";
import MorphingSVG from "@/components/animations/morphing-svg";
import Counter from "@/components/animations/counter";
import Marquee from "@/components/ui/marquee";
import MagneticButton from "@/components/ui/magnetic-button";
import { motion } from "framer-motion";
import { STATS, BRAND } from "@/config/brand";
import { cn } from "@/lib/utils";

const BLOB_PATHS = [
  "M46,-62.4C58.3,-53.5,65.6,-37.9,69.4,-21.8C73.2,-5.7,73.5,11,67.5,25C61.5,39,49.2,50.3,35.4,58.4C21.6,66.5,6.3,71.4,-9,69.7C-24.3,68,-39.6,59.7,-52.3,48C-65,36.3,-75.1,21.2,-77,4.9C-78.9,-11.4,-72.6,-28.9,-62,-42.4C-51.4,-55.9,-36.5,-65.4,-21.4,-71.2C-6.3,-77,9,-79.1,23.7,-74.9C38.4,-70.7,33.7,-71.3,46,-62.4Z",
  "M44.8,-59.1C57,-49.2,64.9,-34.4,69.2,-18.5C73.5,-2.6,74.2,14.4,68.4,28.8C62.6,43.2,50.3,55,36.1,63.1C21.9,71.2,5.8,75.6,-10.7,74.4C-27.2,73.2,-44.1,66.4,-57.3,54.8C-70.5,43.2,-80,26.8,-81.2,9.9C-82.4,-7,-75.3,-24.4,-64.5,-37.7C-53.7,-51,-39.2,-60.2,-24.6,-68.5C-10,-76.8,4.7,-84.2,19.3,-82.2C33.9,-80.2,32.6,-69,44.8,-59.1Z",
  "M53.3,-64.2C67.4,-53.5,75.8,-36.4,77.2,-19.1C78.6,-1.8,73,15.7,63.5,29.5C54,43.3,40.6,53.4,25.8,60C11,66.6,-5.2,69.7,-21.4,66.8C-37.6,63.9,-53.9,55,-63.9,41.6C-73.9,28.2,-77.6,10.3,-74.8,-6.5C-72,-23.3,-62.7,-39,-50.1,-50C-37.5,-61,-21.8,-67.3,-4.1,-62.5C13.6,-57.7,39.2,-74.9,53.3,-64.2Z",
];

const FEATURES = [
  {
    number: "01",
    title: "Neural Adaptive Technology",
    description:
      "Our AI studies your listening profile and reconfigures acoustic output in real time — sound that learns you.",
    color: "text-brand-primary",
    border: "border-brand-primary/25",
    bg: "bg-brand-primary/5",
  },
  {
    number: "02",
    title: "Quantum Acoustic Engine",
    description:
      "A proprietary driver array achieves 20Hz–40kHz response with zero harmonic distortion at full amplitude.",
    color: "text-brand-plasma",
    border: "border-brand-plasma/25",
    bg: "bg-brand-plasma/5",
  },
  {
    number: "03",
    title: "Biometric Audio Sync",
    description:
      "Heart rate, stress levels, and brainwave state modulate the sound environment automatically.",
    color: "text-brand-secondary",
    border: "border-brand-secondary/25",
    bg: "bg-brand-secondary/5",
  },
  {
    number: "04",
    title: "Spatial Audio Matrix",
    description:
      "360° holographic sound fields reconstruct any acoustic environment with centimetre-precise positioning.",
    color: "text-brand-accent",
    border: "border-brand-accent/25",
    bg: "bg-brand-accent/5",
  },
] as const;

const TECH_KEYWORDS = [
  "Neural ANC",
  "·",
  "40kHz Response",
  "·",
  "Spatial Audio",
  "·",
  "Quantum Drivers",
  "·",
  "Biometric Sync",
  "·",
  "0.2ms Latency",
  "·",
  "Titanium Frame",
  "·",
  "IPX8 Rated",
  "·",
  "48h Battery",
  "·",
  "Room Mapping",
  "·",
  "Holographic Field",
  "·",
  "Wi-Fi 6E",
  "·",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative section-padding overflow-hidden"
      aria-label="About AURA"
    >
      <div className="absolute inset-0 bg-grid opacity-10" aria-hidden="true" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] rounded-full bg-brand-plasma/5 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-aura relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 xl:gap-24 mb-24">
          <StoryColumn />
          <StatsColumn />
        </div>
        <FeatureGrid />
      </div>
      <TechMarquee />
    </section>
  );
}

function StoryColumn() {
  return (
    <div className="flex flex-col justify-center">
      <AnimatedSection animation="fadeUp">
        <span className="inline-block mb-5 text-xs font-mono tracking-[0.2em] uppercase text-brand-primary">
          — The Science of Sound
        </span>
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

      {[
        "We started with a single question: what if audio could feel like a state of mind? Three years of acoustic research, neuroscience partnerships, and iterative engineering produced our Neural Adaptive Engine — a system that doesn't just play music. It thinks.",
        "Every AURA product is manufactured in a single facility in Osaka, Japan, where our technicians hand-assemble each driver unit under 3× optical magnification. No compromises. No shortcuts.",
      ].map((text, i) => (
        <AnimatedSection
          key={i}
          animation="fadeUp"
          delay={i * 0.12}
          className="mb-5"
        >
          <p className="text-[var(--text-secondary)] leading-loose text-base">
            {text}
          </p>
        </AnimatedSection>
      ))}

      <AnimatedSection animation="fadeUp" delay={0.25} className="mt-4">
        <MagneticButton
          variant="outline"
          size="md"
          href="#technology"
          as="a"
          strength={0.25}
          className="self-start gap-2"
        >
          Our Technology <span aria-hidden>→</span>
        </MagneticButton>
      </AnimatedSection>

      <div
        className="mt-12 w-28 h-28 text-brand-plasma opacity-15 hidden lg:block"
        aria-hidden="true"
      >
        <MorphingSVG
          paths={BLOB_PATHS}
          trigger="auto"
          duration={3}
          fill="currentColor"
          viewBox="-100 -100 200 200"
        />
      </div>
    </div>
  );
}

function StatsColumn() {
  const statMeta = [
    {
      color: "text-brand-primary",
      border: "border-brand-primary/20",
      bg: "bg-brand-primary/5",
    },
    {
      color: "text-brand-plasma",
      border: "border-brand-plasma/20",
      bg: "bg-brand-plasma/5",
    },
    {
      color: "text-brand-secondary",
      border: "border-brand-secondary/20",
      bg: "bg-brand-secondary/5",
    },
    {
      color: "text-brand-accent",
      border: "border-brand-accent/20",
      bg: "bg-brand-accent/5",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 content-start">
      {STATS.map((stat, i) => {
        const meta = statMeta[i];
        const numericVal = parseFloat(stat.value);
        const hasDecimal = stat.value.includes(".");
        const decimals = hasDecimal
          ? (stat.value.split(".")[1]?.length ?? 1)
          : 0;

        return (
          <AnimatedSection
            key={stat.label}
            animation="scaleUp"
            delay={i * 0.08}
          >
            <div
              className={cn(
                "relative p-5 rounded-2xl border flex flex-col justify-between transition-all duration-500 group cursor-default hover:border-opacity-60 min-h-[140px]",
                meta.border,
                meta.bg,
              )}
            >
              <span
                className={cn(
                  "absolute top-3 right-3 w-1.5 h-1.5 rounded-full opacity-60 group-hover:opacity-100 transition-opacity",
                  meta.color.replace("text-", "bg-"),
                )}
                aria-hidden="true"
              />
              <div>
                <Counter
                  from={0}
                  to={numericVal}
                  duration={2.2}
                  suffix={stat.suffix}
                  decimals={decimals}
                  className={cn(
                    "text-4xl lg:text-5xl font-display font-bold leading-none",
                    meta.color,
                  )}
                />
              </div>
              <p className="mt-3 text-xs text-[var(--text-muted)] leading-relaxed tracking-wide">
                {stat.label}
              </p>
              <motion.span
                className={cn(
                  "absolute bottom-0 left-0 h-[2px] rounded-b-2xl",
                  meta.color.replace("text-", "bg-"),
                )}
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 1.2,
                  delay: 0.2 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </div>
          </AnimatedSection>
        );
      })}

      <AnimatedSection
        animation="slideLeft"
        delay={0.35}
        className="col-span-2"
      >
        <div className="relative p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">
              Years of R&D
            </p>
            <Counter
              from={0}
              to={3}
              duration={1.8}
              suffix=" years"
              className="text-2xl font-display font-bold text-[var(--text-primary)]"
            />
          </div>
          <span
            className="absolute left-1/2 -translate-x-1/2 w-px h-8 bg-[var(--border)]"
            aria-hidden
          />
          <div className="text-right">
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">
              Hand-built in
            </p>
            <p className="text-sm font-medium text-[var(--text-primary)]">
              Osaka, Japan
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}

function FeatureGrid() {
  return (
    <div>
      <AnimatedSection
        animation="fadeUp"
        className="mb-10 flex items-center gap-4"
      >
        <span
          className="h-px flex-1 max-w-[80px] bg-brand-primary opacity-40"
          aria-hidden
        />
        <span className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Core Technologies
        </span>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {FEATURES.map((feature, i) => (
          <AnimatedSection
            key={feature.number}
            animation="fadeUp"
            delay={i * 0.09}
          >
            <motion.div
              className={cn(
                "group relative p-6 rounded-2xl border h-full flex flex-col transition-all duration-500 hover:shadow-lg cursor-default",
                feature.border,
                feature.bg,
              )}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
            >
              <span
                className={cn(
                  "text-xs font-mono mb-4 opacity-60 font-medium",
                  feature.color,
                )}
              >
                {feature.number}
              </span>
              <h3
                className={cn(
                  "text-base font-display font-semibold mb-3 leading-snug",
                  feature.color,
                )}
              >
                {feature.title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed flex-1">
                {feature.description}
              </p>
              <motion.span
                className={cn("mt-4 text-sm font-mono", feature.color)}
                initial={{ opacity: 0, x: -8 }}
                whileHover={{ opacity: 1, x: 0 }}
              >
                Learn more →
              </motion.span>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}

function TechMarquee() {
  return (
    <div className="mt-24 border-y border-[var(--border)] py-5">
      <Marquee speed={35} gap={32}>
        {TECH_KEYWORDS.map((kw, i) => (
          <span
            key={i}
            className={cn(
              "text-xs font-mono tracking-widest uppercase shrink-0",
              kw === "·" ? "text-brand-primary/40" : "text-[var(--text-muted)]",
            )}
          >
            {kw}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
