"use client";

import { useRef, useEffect } from "react";
import { gsap, registerGSAPPlugins } from "@/lib/gsap/config";
import MagneticButton from "@/components/ui/magnetic-button";

export default function HeroCTA() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
  }, []);

  return (
    <div
      ref={ref}
      className="flex flex-wrap items-center justify-center gap-4 mt-12"
    >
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

      <MagneticButton
        variant="ghost"
        size="lg"
        href="#experience"
        as="a"
        strength={0.25}
        className="group gap-3"
      >
        <span className="relative flex items-center justify-center w-7 h-7">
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
        Watch Film
      </MagneticButton>

      <div className="w-full flex justify-center mt-2">
        <span className="text-xs font-mono text-[var(--text-muted)] tracking-widest">
          48h battery · 0.2ms latency · Neural ANC
        </span>
      </div>
    </div>
  );
}
