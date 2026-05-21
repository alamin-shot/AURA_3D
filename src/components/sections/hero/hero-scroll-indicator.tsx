"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap, registerGSAPPlugins } from "@/lib/gsap/config";
import ChevronDown from "@/components/ui/svgs/chevron-down";
import { cn } from "@/lib/utils";

interface HeroScrollIndicatorProps {
  className?: string;
  label?: string;
}

export default function HeroScrollIndicator({
  className,
  label = "Scroll to discover",
}: HeroScrollIndicatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAPPlugins();
    const el = containerRef.current;
    if (!el) return;
    gsap.fromTo(
      el,
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 1.6 },
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 opacity-0",
        className,
      )}
      aria-label={label}
    >
      <div className="relative w-[22px] h-[36px] rounded-full border border-[var(--text-muted)] flex justify-center pt-[7px]">
        <motion.span
          className="w-[2px] h-[8px] rounded-full bg-brand-primary"
          animate={{ y: [0, 9, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <span
        className="text-[10px] font-mono tracking-[0.22em] uppercase text-[var(--text-muted)]"
        style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
      >
        {label}
      </span>
      <motion.div
        className="flex flex-col items-center gap-0.5 mt-1"
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="text-[var(--text-muted)]" opacity={0.5} />
        <ChevronDown className="text-[var(--text-muted)]" />
      </motion.div>
    </div>
  );
}
