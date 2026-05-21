"use client";

import { motion } from "framer-motion";
import Counter from "@/components/animations/counter";

import { cn } from "@/lib/utils";
import type { StatItem } from "@/types";
import Sparkline from "../svgs/sparkline";

interface AboutStatCardProps {
  stat: StatItem;
  meta: {
    color: string;
    border: string;
    bg: string;
    line: string;
    stroke: string;
    glow: string;
  };
  index: number;
}

export default function AboutStatCard({ stat, meta, index }: AboutStatCardProps) {
  const numericVal = parseFloat(stat.value);
  const hasDecimal = stat.value.includes(".");
  const decimals = hasDecimal ? (stat.value.split(".")[1]?.length ?? 1) : 0;

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden p-5 rounded-2xl border flex flex-col min-h-[168px] cursor-default group",
        meta.border,
        meta.bg,
      )}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${meta.glow} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <motion.div
        className="absolute inset-x-0 top-0 h-px pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent, ${meta.stroke}, transparent)`,
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: [0, 1, 0] }}
        viewport={{ once: true }}
        transition={{
          duration: 1.1,
          delay: 0.2 + index * 0.1,
          ease: "easeOut",
        }}
        aria-hidden="true"
      />

      <div className="flex items-center justify-between mb-3 z-10">
        <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-[var(--text-muted)]">
          Live
        </span>
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-60",
              meta.line,
            )}
          />
          <span
            className={cn(
              "relative inline-flex rounded-full h-2.5 w-2.5",
              meta.line,
            )}
          />
        </span>
      </div>

      <div className="flex-1 flex items-center z-10">
        <Counter
          from={0}
          to={numericVal}
          duration={2.4}
          suffix={stat.suffix}
          decimals={decimals}
          className={cn(
            "text-[2.6rem] lg:text-[3rem] font-display font-bold leading-none tracking-tight",
            meta.color,
          )}
        />
      </div>

      <div className="mb-3 z-10 opacity-25 group-hover:opacity-55 transition-opacity duration-500">
        <Sparkline stroke={meta.stroke} index={index} />
      </div>

      <p className="text-[11px] text-[var(--text-muted)] leading-relaxed tracking-wide z-10">
        {stat.label}
      </p>

      <motion.div
        className={cn(
          "absolute bottom-0 left-0 h-[2px] rounded-b-2xl",
          meta.line,
        )}
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: 1.4,
          delay: 0.2 + index * 0.12,
          ease: [0.16, 1, 0.3, 1],
        }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
