"use client";

import { useRef, useEffect, useCallback } from "react";
import { gsap, ScrollTrigger, registerGSAPPlugins } from "@/lib/gsap/config";
import FeaturePanel from "@/components/ui/cards/feature-panel";
import type { FeatureItem } from "@/config/features_config/features";

interface FeatureScrollProps {
  features: FeatureItem[];
}

export default function FeatureScroll({ features }: FeatureScrollProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const setDotActive = useCallback(
    (activeIndex: number) => {
      dotsRef.current.forEach((dot, i) => {
        if (!dot) return;
        const isActive = i === activeIndex;
        dot.style.transform = isActive ? "scale(1)" : "scale(0.8)";
        dot.style.opacity = isActive ? "1" : "0.3";
        dot.style.background = isActive
          ? "var(--brand-primary)"
          : "var(--text-muted)";
      });
    },
    [],
  );

  useEffect(() => {
    registerGSAPPlugins();

    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const totalPanels = features.length;

    // Initial active dot
    setDotActive(0);

    const ctx = gsap.context(() => {
      const getTotalShift = () => track.scrollWidth - outer.clientWidth;

      const tween = gsap.to(track, {
        x: () => -getTotalShift(),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: () => `+=${getTotalShift()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 0.5,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const progress = self.progress;
            // Map progress 0‑1 to active panel index
            const activeIndex = Math.min(
              Math.round(progress * (totalPanels - 1)),
              totalPanels - 1,
            );
            setDotActive(activeIndex);
          },
        },
      });

      // ── Panel text reveal animations ──
      const panels = track.querySelectorAll<HTMLDivElement>(".feature-panel");

      panels.forEach((panel, i) => {
        const items = panel.querySelectorAll<HTMLElement>(".reveal-item");
        if (!items.length) return;

        const startProgress = i / totalPanels;
        const endProgress = (i + 0.5) / totalPanels;

        if (i === 0) {
          gsap.set(items, { y: 0, opacity: 1, filter: "blur(0px)" });
        } else {
          gsap.fromTo(
            items,
            { y: 40, opacity: 0.1, filter: "blur(4px)" },
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.5,
              stagger: 0.06,
              ease: "power2.out",
              scrollTrigger: {
                trigger: outer,
                start: startProgress,
                end: endProgress,
                scrub: 0.5,
                containerAnimation: tween,
              },
            },
          );
        }
      });
    }, outer);

    return () => ctx.revert();
  }, [features.length, setDotActive]);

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

      {/* Progress dots */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20"
        aria-hidden="true"
      >
        {features.map((_, i) => (
          <span
            key={i}
            ref={(el) => { dotsRef.current[i] = el; }}
            className="progress-dot block w-2.5 h-2.5 rounded-full transition-all duration-200"
            style={{
              background: "var(--text-muted)",
              opacity: 0.3,
              transform: "scale(0.8)",
            }}
          />
        ))}
      </div>
    </div>
  );
}