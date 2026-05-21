"use client";

import { useRef, useEffect } from "react";
import { gsap, registerGSAPPlugins } from "@/lib/gsap/config";
import { BRAND } from "@/config/brand";
import { cn } from "@/lib/utils";

export default function HeroTitle() {
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    registerGSAPPlugins();
    const lines = [line1Ref.current, line2Ref.current, line3Ref.current];
    const tl = gsap.timeline({ delay: 0.25 });

    if (eyebrowRef.current) {
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 16, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          ease: "power3.out",
        },
        0,
      );
    }
    tl.fromTo(
      lines.filter(Boolean),
      { yPercent: 108 },
      { yPercent: 0, duration: 1.1, stagger: 0.1, ease: "expo.out" },
      0.18,
    );
    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
        0.72,
      );
    }
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div ref={eyebrowRef} className="mb-8 opacity-0">
        <span
          className={cn(
            "inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-mono tracking-[0.18em] uppercase border border-brand-primary/30 bg-brand-primary/8 text-brand-primary",
          )}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-primary" />
          </span>
          Introducing {BRAND.name}
          <span className="opacity-50">·</span>
          Neural Audio
        </span>
      </div>

      <h1
        className="font-display font-bold leading-[0.92] tracking-[-0.02em] text-center text-[clamp(3.8rem,11.5vw,9rem)]"
        aria-label="Sound Beyond Perception"
      >
        <span className="block overflow-hidden">
          <span
            ref={line1Ref}
            className="block text-[var(--text-primary)]"
            aria-hidden
          >
            SOUND
          </span>
        </span>
        <span className="block overflow-hidden">
          <span
            ref={line2Ref}
            className="block text-gradient-primary"
            aria-hidden
          >
            BEYOND
          </span>
        </span>
        <span className="block overflow-hidden">
          <span
            ref={line3Ref}
            className="block"
            aria-hidden
            style={{
              WebkitTextStroke: "clamp(1px, 0.15vw, 2px) var(--brand-primary)",
              color: "transparent",
            }}
          >
            PERCEPTION
          </span>
        </span>
      </h1>

      <p
        ref={subtitleRef}
        className="mt-8 max-w-lg text-center opacity-0 text-[var(--text-secondary)] leading-relaxed text-base md:text-lg font-body"
      >
        {BRAND.description}
      </p>
    </div>
  );
}
