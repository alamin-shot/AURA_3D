"use client";

import { useRef, useCallback } from "react";
import type { RefObject } from "react";
import { gsap } from "@/lib/gsap/config";

interface UseMagneticOptions {
  strength?: number; // 0–1, default 0.4
  ease?: number; // gsap ease value, default 0.15
}

interface UseMagneticReturn {
  ref: RefObject<HTMLElement | null>;
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
}

export function useMagnetic(
  options: UseMagneticOptions = {},
): UseMagneticReturn {
  const { strength = 0.4, ease = 0.15 } = options;
  const ref = useRef<HTMLElement>(null);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;

      gsap.to(el, {
        x: dx,
        y: dy,
        duration: ease,
        ease: "power2.out",
      });
    },
    [strength, ease],
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
    });
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
