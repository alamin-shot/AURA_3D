"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger, registerGSAPPlugins } from "@/lib/gsap/config";
import Counter from "@/components/animations/counter";
import type { CSSProperties } from "react";

interface Feature {
  number: string;
  label: string;
  title: string;
  body: string;
  metric: string;
  metricLabel: string;
  color: string;
  accent: string;
}

interface FeatureScrollProps {
  features: Feature[];
}

export default function FeatureScroll({ features }: FeatureScrollProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // ✅ Store the main tween so we can pass it as containerAnimation
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    registerGSAPPlugins();

    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const panels = track.querySelectorAll<HTMLDivElement>(".feature-panel");
    const totalShift = track.scrollWidth - outer.clientWidth;

    const ctx = gsap.context(() => {
      // ✅ Capture the tween reference
      tweenRef.current = gsap.to(track, {
        x: -totalShift,
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: () => `+=${totalShift + window.innerHeight * 0.5}`,
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // ✅ Pass the tween (Animation) — not a ScrollTrigger instance
      panels.forEach((panel, i) => {
        if (i === 0) return;
        gsap.fromTo(
          panel,
          { opacity: 0.4, scale: 0.97 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "top top",
              end: () => `+=${totalShift + window.innerHeight * 0.5}`,
              scrub: 1.2,
              // ✅ tweenRef.current is gsap.core.Tween which extends Animation
              containerAnimation: tweenRef.current ?? undefined,
            },
          },
        );
      });
    }, outer);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={outerRef} className="relative h-screen overflow-hidden">
      <div
        ref={trackRef}
        className="absolute top-0 left-0 h-full flex"
        style={{ width: `${features.length * 100}vw` }}
      >
        {features.map((f, i) => (
          <FeaturePanel key={f.number} feature={f} index={i} />
        ))}
      </div>

      <ProgressDots count={features.length} />
    </div>
  );
}

function FeaturePanel({
  feature: f,
  index,
}: {
  feature: Feature;
  index: number;
}) {
  const metricNum = parseFloat(f.metric);
  const metricSuffix = f.metric.replace(String(metricNum), "");
  const hasDecimal = f.metric.includes(".");

  return (
    <div
      className="feature-panel relative flex-shrink-0 w-screen h-full flex items-center"
      aria-label={`Feature ${f.number}: ${f.label}`}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{
          background: `linear-gradient(to bottom, transparent, ${f.color}, transparent)`,
        }}
        aria-hidden="true"
      />

      <div className="container-aura grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-center py-16">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span
              className="font-mono text-5xl font-bold leading-none opacity-15"
              style={{ color: f.color }}
            >
              {f.number}
            </span>
            <span
              className="px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase border"
              style={{
                color: f.color,
                borderColor: `${f.color}40`,
                background: f.accent,
              }}
            >
              {f.label}
            </span>
          </div>

          <h3
            className="font-display font-bold leading-tight mb-6"
            style={{
              fontSize: "clamp(1.9rem, 4vw, 3.2rem)",
              color: "var(--text-primary)",
            }}
          >
            {f.title}
          </h3>

          <p className="text-[var(--text-secondary)] leading-loose text-base mb-8 max-w-md">
            {f.body}
          </p>

          <div className="flex items-end gap-2">
            <Counter
              from={0}
              to={isNaN(metricNum) ? 0 : metricNum}
              duration={1.8}
              suffix={isNaN(metricNum) ? "" : metricSuffix}
              decimals={hasDecimal ? 1 : 0}
              className="font-display font-bold leading-none"
              style={
                {
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  color: f.color,
                } as CSSProperties
              }
            />
            <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-widest mb-2">
              {f.metricLabel}
            </span>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-center">
          <FeatureVisual feature={f} index={index} />
        </div>
      </div>

      <span
        className="absolute bottom-8 right-8 font-mono text-[10px] tracking-widest uppercase opacity-30"
        style={{ color: f.color }}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")} / {String(4).padStart(2, "0")}
      </span>
    </div>
  );
}

function FeatureVisual({
  feature: f,
  index,
}: {
  feature: Feature;
  index: number;
}) {
  const shapes = [
    <svg
      key="anc"
      viewBox="0 0 260 260"
      xmlns="http://www.w3.org/2000/svg"
      className="w-64 h-64 opacity-80"
    >
      {[30, 60, 90, 115, 130].map((r, i) => (
        <circle
          key={r}
          cx="130"
          cy="130"
          r={r}
          fill="none"
          stroke={f.color}
          strokeWidth={i === 4 ? 0.5 : 1}
          opacity={0.15 + i * 0.15}
          strokeDasharray={i % 2 === 0 ? "4 6" : "none"}
        />
      ))}
      <circle cx="130" cy="130" r="14" fill={f.color} opacity={0.9} />
      <circle cx="130" cy="130" r="6" fill="var(--bg)" />
    </svg>,

    <svg
      key="spatial"
      viewBox="0 0 260 260"
      xmlns="http://www.w3.org/2000/svg"
      className="w-64 h-64 opacity-80"
    >
      {[40, 75, 110, 145].map((r, i) => (
        <path
          key={r}
          d={`M ${130 - r * 0.86} ${130 - r * 0.5} A ${r} ${r} 0 0 1 ${130 + r * 0.86} ${130 - r * 0.5}`}
          fill="none"
          stroke={f.color}
          strokeWidth={1.5 - i * 0.2}
          opacity={0.7 - i * 0.12}
        />
      ))}
      <rect
        x="122"
        y="130"
        width="16"
        height="40"
        rx="8"
        fill={f.color}
        opacity={0.8}
      />
    </svg>,

    <svg
      key="wave"
      viewBox="0 0 260 120"
      xmlns="http://www.w3.org/2000/svg"
      className="w-72 h-36 opacity-80"
    >
      <path
        d="M0,60 C20,30 40,90 60,60 C80,30 100,90 120,60 C140,30 160,90 180,60 C200,30 220,90 240,60 C250,45 255,52 260,60"
        fill="none"
        stroke={f.color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M0,60 C20,50 40,70 60,60 C80,50 100,70 120,60 C140,50 160,70 180,60 C200,50 220,70 240,60 C250,55 255,57 260,60"
        fill="none"
        stroke={f.color}
        strokeWidth="1"
        opacity={0.3}
        strokeLinecap="round"
      />
    </svg>,

    <svg
      key="bio"
      viewBox="0 0 260 120"
      xmlns="http://www.w3.org/2000/svg"
      className="w-72 h-36 opacity-80"
    >
      <path
        d="M0,60 L40,60 L55,30 L65,90 L80,20 L95,100 L110,60 L150,60 L165,45 L175,75 L185,60 L260,60"
        fill="none"
        stroke={f.color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="80" cy="20" r="4" fill={f.color} />
    </svg>,
  ];

  return (
    <motion.div
      className="relative"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        className="absolute inset-0 blur-3xl rounded-full scale-75"
        style={{ background: f.accent }}
        aria-hidden="true"
      />
      <div className="relative">{shapes[index]}</div>
    </motion.div>
  );
}

function ProgressDots({ count }: { count: number }) {
  return (
    <div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] opacity-50"
        />
      ))}
    </div>
  );
}
