"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { useCursorContext } from "@/context/cursor-context";
import type { TestimonialItem } from "@/types";

interface TestimonialSliderProps {
  testimonials: TestimonialItem[];
}

/**
 * CLIENT — Framer Motion drag-to-scroll testimonial strip.
 */
export default function TestimonialSlider({
  testimonials,
}: TestimonialSliderProps) {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const { setVariant, setText } = useCursorContext();

  return (
    <div
      ref={constraintsRef}
      className="overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)",
      }}
    >
      <motion.div
        className="flex gap-5 cursor-grab active:cursor-grabbing"
        drag="x"
        dragConstraints={constraintsRef}
        dragElastic={0.08}
        dragTransition={{ bounceDamping: 25, bounceStiffness: 200 }}
        onDragStart={() => {
          setVariant("drag");
          setText("drag");
        }}
        onDragEnd={() => {
          setVariant("default");
          setText("");
        }}
      >
        {[...testimonials, ...testimonials].map((t, i) => (
          <TestimonialCard key={`${t.id}-${i}`} testimonial={t} />
        ))}
      </motion.div>
    </div>
  );
}

/* ── Individual card ───────────────────────────────────────────────────────── */

function TestimonialCard({ testimonial: t }: { testimonial: TestimonialItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className={cn(
        "relative flex-shrink-0 w-[min(380px,85vw)] p-8 rounded-2xl border select-none",
        "transition-colors duration-300",
        "border-[var(--border)] bg-[var(--surface)]",
      )}
      animate={{
        borderColor: hovered ? "rgba(255,0,110,0.35)" : "var(--border)",
        y: hovered ? -6 : 0,
      }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Quote mark */}
      <span
        className="absolute top-5 right-7 font-display text-6xl font-bold leading-none opacity-8 text-brand-secondary select-none"
        aria-hidden="true"
      >
        `
      </span>

      {/* Stars */}
      <div className="flex gap-1 mb-5" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className="text-brand-accent text-sm"
            aria-hidden="true"
          >
            ★
          </span>
        ))}
      </div>

      {/* Quote text */}
      <blockquote className="text-[var(--text-primary)] leading-relaxed text-[15px] mb-8 font-body">
        `{t.quote}`
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3">
        {/* Avatar initials */}
        <div
          className="w-10 h-10 rounded-full bg-brand-secondary/15 border border-brand-secondary/25 flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <span className="text-xs font-mono font-medium text-brand-secondary">
            {t.author
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
        </div>

        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {t.author}
          </p>
          <p className="text-xs text-[var(--text-muted)] font-mono">
            {t.role} · {t.company}
          </p>
        </div>
      </div>

      {/* Bottom accent line (animated on hover) */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-2xl bg-brand-secondary"
        animate={{ scaleX: hovered ? 1 : 0, originX: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.article>
  );
}
