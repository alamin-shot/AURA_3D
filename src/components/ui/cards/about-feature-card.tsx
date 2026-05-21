"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { aboutFeatureIcons } from "@/components/ui/svgs/about-features";
import type { AboutFeature } from "@/config/about_config/about-features";
import { cn } from "@/lib/utils";

export default function AboutFeatureCard({
  feature: f,
}: {
  feature: AboutFeature;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={cn(
        "group relative overflow-hidden p-6 rounded-2xl border h-full flex flex-col cursor-default",
        f.border,
        f.bg,
      )}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 350, damping: 24 }}
    >
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          background: hovered
            ? `radial-gradient(ellipse 80% 70% at 50% 100%, ${f.glow} 0%, transparent 70%)`
            : "none",
        }}
        transition={{ duration: 0.4 }}
        aria-hidden="true"
      />

      {/* Top sweep line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent, ${f.stroke}, transparent)`,
        }}
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        aria-hidden="true"
      />

      {/* Watermark number */}
      <span
        className={cn(
          "absolute -right-3 -top-4 text-[6rem] font-display font-bold leading-none select-none pointer-events-none",
          f.color,
        )}
        style={{ opacity: hovered ? 0.07 : 0.04, transition: "opacity 0.4s" }}
        aria-hidden="true"
      >
        {f.number}
      </span>

      {/* Header: number + icon */}
      <div className="flex items-start justify-between mb-5 z-10">
        <span
          className={cn(
            "inline-flex items-center justify-center w-7 h-7 rounded-lg text-[11px] font-mono font-semibold",
            f.color,
          )}
          style={{
            background: `${f.stroke}14`,
            border: `1px solid ${f.stroke}30`,
          }}
        >
          {f.number}
        </span>

        <motion.div
          className={cn("w-10 h-10", f.color)}
          animate={{ opacity: hovered ? 0.9 : 0.4, scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.35 }}
          aria-hidden="true"
        >
          {aboutFeatureIcons[f.number]}
        </motion.div>
      </div>

      {/* Title */}
      <h3
        className={cn(
          "text-base font-display font-semibold mb-3 leading-snug z-10",
          f.color,
        )}
      >
        {f.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-[var(--text-secondary)] leading-relaxed flex-1 z-10">
        {f.description}
      </p>

      {/* Explore link */}
      <motion.div
        className="mt-4 z-10"
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
        transition={{ duration: 0.3 }}
      >
        <span
          className={cn("text-xs font-mono flex items-center gap-1.5", f.color)}
        >
          Explore
          <motion.span
            animate={{ x: hovered ? 3 : 0 }}
            transition={{ duration: 0.25 }}
          >
            →
          </motion.span>
        </span>
      </motion.div>

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] rounded-b-2xl pointer-events-none"
        style={{ background: f.stroke }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
