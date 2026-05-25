"use client";

import { useRef } from "react";
import { useCursorContext } from "@/context/cursor-context";
import TestimonialCard from "@/components/ui/cards/testimonial-card";
import type { TestimonialItem } from "@/types";

interface TestimonialSliderProps {
  testimonials: TestimonialItem[];
}

export default function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setVariant, setText } = useCursorContext();

  // Create a seamless loop by duplicating the items
  const items = [...testimonials, ...testimonials];

  return (
    <div
      ref={containerRef}
      className="overflow-hidden group"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)",
      }}
      onMouseEnter={() => {
        setVariant("drag");
        setText("drag");
      }}
      onMouseLeave={() => {
        setVariant("default");
        setText("");
      }}
    >
      <div
        className="flex gap-5 w-max animate-marquee-testimonials group-hover:[animation-play-state:paused]"
        aria-label="Customer testimonials"
      >
        {items.map((t, i) => (
          <TestimonialCard
            key={`${t.id}-${i}`}
            testimonial={t}
          />
        ))}
      </div>
    </div>
  );
}