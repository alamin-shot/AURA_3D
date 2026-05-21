"use client";

import { useEffect, useRef } from "react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

/**
 * CLIENT — thin progress bar fixed to the very top of the viewport.
 * Reads global scroll position and scales the bar via CSS transform
 * (no layout reflow — GPU only).
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const { scrollProgress } = useScrollProgress();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    bar.style.transform = `scaleX(${scrollProgress})`;
  }, [scrollProgress]);

  return (
    <div
      className="fixed top-0 inset-x-0 z-[9998] h-[2px] pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full origin-left will-change-transform"
        style={{
          background:
            "linear-gradient(90deg, var(--brand-primary), var(--brand-plasma), var(--brand-secondary))",
          transform: "scaleX(0)",
          transition: "transform 0.1s linear",
        }}
      />
    </div>
  );
}
