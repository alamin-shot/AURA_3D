"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import type { CursorVariant } from "@/types";

interface CustomCursorProps {
  variant?: CursorVariant;
  text?: string;
}

const RING_CONFIG = {
  default: {
    width: 36,
    height: 36,
    opacity: 1,
    border: "1.5px solid rgba(255,255,255,0.65)",
  },
  text: {
    width: 80,
    height: 80,
    opacity: 0.6,
    border: "1px solid rgba(0,245,212,0.8)",
  },
  link: {
    width: 52,
    height: 52,
    opacity: 1,
    border: "1.5px solid rgba(0,245,212,1)",
  },
  button: {
    width: 64,
    height: 64,
    opacity: 0.9,
    border: "1.5px solid rgba(255,255,255,0.9)",
  },
  drag: {
    width: 72,
    height: 72,
    opacity: 0.8,
    border: "1.5px solid rgba(248,194,0,0.9)",
  },
  hidden: { width: 0, height: 0, opacity: 0, border: "none" },
} as const;

/**
 * CustomCursor — a magnetic dot + trailing ring cursor.
 * Uses Framer Motion spring physics for the ring trail,
 * and a direct RAF loop for the dot (zero latency).
 *
 * Mount once in layout.tsx and pass cursorVariant from context.
 */
export default function CustomCursor({
  variant = "default",
  text = "",
}: CustomCursorProps) {
  // Dot: direct DOM manipulation for zero-latency feel
  const dotRef = useRef<HTMLDivElement>(null);

  // Ring: spring physics for trailing effect
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);
  const springX = useSpring(ringX, { stiffness: 200, damping: 28, mass: 0.6 });
  const springY = useSpring(ringY, { stiffness: 200, damping: 28, mass: 0.6 });

  useEffect(() => {
    // Skip on touch devices
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    let rafId = 0;
    let mouseX = -100;
    let mouseY = -100;

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }

    function updateDot() {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
      }
      ringX.set(mouseX);
      ringY.set(mouseY);
      rafId = requestAnimationFrame(updateDot);
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(updateDot);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [ringX, ringY]);

  const config = RING_CONFIG[variant];

  return (
    <>
      {/* Dot — zero latency via RAF */}
      <div
        ref={dotRef}
        className={cn(
          "fixed top-0 left-0 z-[9999] rounded-full pointer-events-none",
          "mix-blend-difference will-change-transform",
          variant === "hidden" ? "opacity-0" : "opacity-100",
        )}
        style={{ width: 6, height: 6, background: "#ffffff" }}
        aria-hidden="true"
      />

      {/* Ring — spring physics trail */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] rounded-full pointer-events-none mix-blend-difference will-change-transform"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: config.width,
          height: config.height,
          opacity: config.opacity,
          border: config.border,
          backgroundColor:
            variant === "button" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        {/* Label inside ring (drag / custom text) */}
        {text && (
          <motion.span
            className="absolute inset-0 flex items-center justify-center text-white text-[10px] font-mono tracking-widest uppercase"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
          >
            {text}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
