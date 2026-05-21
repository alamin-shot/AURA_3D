"use client";

import { useRef, useEffect, type RefObject } from "react";
import { motion } from "framer-motion";
import { gsap, registerGSAPPlugins } from "@/lib/gsap/config";
import MagneticButton from "@/components/ui/magnetic-button";
import { useCursorContext } from "@/context/cursor-context";
import { cn } from "@/lib/utils";

interface HeroCTAProps {
  /** External ref — parent passes this so the hero timeline can animate it */
  containerRef?: RefObject<HTMLDivElement | null>;
}

/**
 * HeroCTA — primary + secondary call-to-action buttons.
 * Animates in after the title completes (driven by parent timeline
 * OR via its own fallback timeline when used standalone).
 */
export default function HeroCTA({ containerRef }: HeroCTAProps) {
  const internalRef = useRef<HTMLDivElement>(null);
  const ref = containerRef ?? internalRef;
  const { onMouseEnterLink, onMouseLeaveLink } = useCursorContext();

  // Fallback: animate self if no external timeline drives it
  useEffect(() => {
    if (containerRef) return; // parent owns the animation

    registerGSAPPlugins();
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el.querySelectorAll(":scope > *"),
      { opacity: 0, y: 20, scale: 0.94 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        delay: 1.2,
      },
    );
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={ref}
      className="flex flex-wrap items-center justify-center gap-4 mt-12"
    >
      {/* Primary CTA */}
      <MagneticButton
        variant="primary"
        size="lg"
        href="#products"
        as="a"
        strength={0.3}
        className="group gap-3"
      >
        Explore Products
        <span
          className="inline-block transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        >
          →
        </span>
      </MagneticButton>

      {/* Secondary — ghost with play icon */}
      <MagneticButton
        variant="ghost"
        size="lg"
        href="#experience"
        as="a"
        strength={0.25}
        className="group gap-3"
      >
        {/* Play icon circle */}
        <PlayIcon />
        Watch Film
      </MagneticButton>

      {/* Tiny spec badge */}
      <SpecBadge />
    </div>
  );
}

/** Animated play button circle */
function PlayIcon() {
  return (
    <span className="relative flex items-center justify-center w-7 h-7">
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full border border-[var(--text-secondary)] animate-pulse-ring opacity-50"
        aria-hidden
      />
      <span
        className="relative z-10 text-brand-primary text-xs ml-0.5"
        aria-hidden
      >
        ▶
      </span>
    </span>
  );
}

/** Small trust/spec indicator beneath the CTAs */
function SpecBadge() {
  return (
    <div className="w-full flex justify-center mt-2">
      <span className="text-xs font-mono text-[var(--text-muted)] tracking-widest">
        48h battery · 0.2ms latency · Neural ANC
      </span>
    </div>
  );
}
