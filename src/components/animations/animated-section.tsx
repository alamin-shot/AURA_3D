"use client";

import { useRef, } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { VARIANTS, TRANSITIONS } from "@/config/animations";
import type { AnimatedSectionProps } from "@/types";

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
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });
  const variant = VARIANTS[animation] ?? VARIANTS.fadeUp;

  return (
    <motion.div
      ref={ref}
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
    </motion.div>
  );
}
