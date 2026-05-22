"use client";

import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/magnetic-button";
import { VARIANTS, TRANSITIONS } from "@/config/animations";
import type { ProductItem } from "@/types";

interface ProductDetailProps {
  product: ProductItem;
}

export default function ProductDetail({ product: p }: ProductDetailProps) {
  return (
    <motion.div
      id={`panel-${p.id}`}
      role="tabpanel"
      variants={VARIANTS.fadeUp}
      initial="hidden"
      animate="visible"
      exit="hidden"
      transition={{ ...TRANSITIONS.smooth, duration: 0.4 }}
    >
      <span
        className="inline-block px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase mb-4"
        style={{
          background: `${p.color}18`,
          color: p.color,
          border: `1px solid ${p.color}30`,
        }}
      >
        {p.tagline}
      </span>

      <div className="flex items-end gap-4 mb-5">
        <h3
          className="font-display font-bold leading-none"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: p.color }}
        >
          {p.name}
        </h3>
        <span className="text-2xl font-mono font-medium text-[var(--text-secondary)] pb-1">
          {p.price}
        </span>
      </div>

      <p className="text-[var(--text-secondary)] leading-relaxed text-base mb-8 max-w-md">
        {p.description}
      </p>

      <ul className="flex flex-wrap gap-2 mb-10" aria-label="Product features">
        {p.features.map((f) => (
          <li key={f}>
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono border"
              style={{
                borderColor: `${p.color}30`,
                color: p.color,
                background: `${p.color}08`,
              }}
            >
              <span
                className="w-1 h-1 rounded-full"
                style={{ background: p.color }}
                aria-hidden="true"
              />
              {f}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <div className="rounded-full" style={{ background: p.color }}>
          <MagneticButton
            variant="primary"
            size="md"
            strength={0.3}
            className="gap-2 bg-transparent hover:bg-black/10 text-brand-void"
          >
            Order Now — {p.price}
          </MagneticButton>
        </div>
        <MagneticButton
          variant="ghost"
          size="md"
          strength={0.2}
          className="gap-2"
        >
          Learn More →
        </MagneticButton>
      </div>
    </motion.div>
  );
}
