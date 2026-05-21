"use client";

import { useRef, type ElementType } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { VARIANTS, TRANSITIONS } from "@/config/animations";
import type { AnimatedSectionProps } from "@/types";

/**
 * AnimatedSection — wraps children in a Framer Motion container
 * that animates in when it enters the viewport.
 *
 * @example
 * <AnimatedSection animation="fadeUp" delay={0.2}>
 *   <h2>Hello</h2>
 * </AnimatedSection>
 */
export default function AnimatedSection({
  children,
  animation = "fadeUp",
  delay = 0,
  duration = 0.85,
  threshold = 0.15,
  className,
  once = true,
  as: Tag = "div",
}: AnimatedSectionProps) {
  const ref = useRef<Element>(null);
  const isInView = useInView(ref, { once, amount: threshold });

  const variant = VARIANTS[animation] ?? VARIANTS.fadeUp;

  const MotionTag = motion(Tag as ElementType);

  return (
    <MotionTag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn("will-animate", className)}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variant}
      transition={{
        ...TRANSITIONS.smooth,
        duration,
        delay,
      }}
    >
      {children}
    </MotionTag>
  );
}
