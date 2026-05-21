"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useCursorContext } from "@/context/cursor-context";
import MagneticButton from "@/components/ui/magnetic-button";
import type { ProductItem } from "@/types";
import { VARIANTS, TRANSITIONS } from "@/config/animations";
interface ProductViewerSceneProps {
  productId: string;
  color: string;
}
const ProductViewerScene = dynamic<ProductViewerSceneProps>(
  () => import("./product-viewer-scene"),
  { ssr: false, loading: () => <ViewerSkeleton /> },
);

interface ProductExperienceProps {
  products: ProductItem[];
}

export default function ProductExperience({
  products,
}: ProductExperienceProps) {
  const [activeId, setActiveId] = useState<string>(products[0].id);
  const active = products.find((p) => p.id === activeId) ?? products[0];
  const { onMouseEnterButton, onMouseLeaveButton } = useCursorContext();

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_520px] gap-12 xl:gap-16 items-start">
      {/* ── Left: selector + specs ──────────────── */}
      <div className="flex flex-col">
        {/* Tab strip */}
        <div
          className="flex gap-1 p-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] mb-10 w-fit"
          role="tablist"
          aria-label="Select product"
        >
          {products.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={p.id === activeId}
              aria-controls={`panel-${p.id}`}
              onClick={() => setActiveId(p.id)}
              onMouseEnter={onMouseEnterButton}
              onMouseLeave={onMouseLeaveButton}
              className={cn(
                "relative px-5 py-2.5 rounded-xl text-sm font-medium tracking-wide transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                p.id === activeId
                  ? "text-brand-void"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              )}
            >
              {p.id === activeId && (
                <motion.span
                  layoutId="product-tab-bg"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: active.color }}
                  transition={TRANSITIONS.spring}
                />
              )}
              <span className="relative z-10">{p.name}</span>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`panel-${active.id}`}
            role="tabpanel"
            variants={VARIANTS.fadeUp}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ ...TRANSITIONS.smooth, duration: 0.4 }}
          >
            {/* Tagline */}
            <span
              className="inline-block px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase mb-4"
              style={{
                background: `${active.color}18`,
                color: active.color,
                border: `1px solid ${active.color}30`,
              }}
            >
              {active.tagline}
            </span>

            {/* Name + price */}
            <div className="flex items-end gap-4 mb-5">
              <h3
                className="font-display font-bold leading-none"
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 4rem)",
                  color: active.color,
                }}
              >
                {active.name}
              </h3>
              <span className="text-2xl font-mono font-medium text-[var(--text-secondary)] pb-1">
                {active.price}
              </span>
            </div>

            {/* Description */}
            <p className="text-[var(--text-secondary)] leading-relaxed text-base mb-8 max-w-md">
              {active.description}
            </p>

            {/* Feature chips */}
            <ul
              className="flex flex-wrap gap-2 mb-10"
              aria-label="Product features"
            >
              {active.features.map((f) => (
                <li key={f}>
                  <span
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono border"
                    style={{
                      borderColor: `${active.color}30`,
                      color: active.color,
                      background: `${active.color}08`,
                    }}
                  >
                    <span
                      className="w-1 h-1 rounded-full"
                      style={{ background: active.color }}
                      aria-hidden="true"
                    />
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA row — FIX: no style prop on MagneticButton */}
            <div className="flex flex-wrap gap-3">
              {/* Primary — coloured background via wrapper */}
              <div
                className="rounded-full"
                style={{ background: active.color }}
              >
                <MagneticButton
                  variant="primary"
                  size="md"
                  strength={0.3}
                  className="gap-2 bg-transparent hover:bg-black/10 text-brand-void"
                >
                  Order Now — {active.price}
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
        </AnimatePresence>
      </div>

      {/* ── Right: 3D viewer ─────────────────────── */}
      <div className="relative">
        <div
          className="relative w-full aspect-square rounded-3xl overflow-hidden border border-[var(--border)]"
          style={{
            background: `radial-gradient(ellipse at 50% 50%, ${active.color}0d 0%, var(--bg) 70%)`,
          }}
        >
          {/* Glow border animation */}
          <motion.div
            key={`glow-${active.id}`}
            className="absolute inset-0 rounded-3xl pointer-events-none z-10"
            animate={{
              boxShadow: `inset 0 0 60px ${active.color}18, 0 0 40px ${active.color}10`,
            }}
            transition={{ duration: 0.6 }}
          />

          {/* Three.js scene */}
          <ProductViewerScene productId={active.id} color={active.color} />

          {/* Label overlay */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="absolute bottom-5 left-5 right-5 z-20"
              variants={VARIANTS.fadeIn}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.3 }}
            >
              <div className="glass rounded-xl px-4 py-3 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  {active.tagline}
                </span>
                <span
                  className="text-xs font-mono font-medium"
                  style={{ color: active.color }}
                >
                  ● Live 3D
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Ground reflection glow */}
        <div
          className="absolute -bottom-6 left-[10%] right-[10%] h-12 blur-xl rounded-full opacity-30 pointer-events-none"
          style={{ background: active.color }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function ViewerSkeleton() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border border-brand-primary/30 animate-pulse" />
    </div>
  );
}
