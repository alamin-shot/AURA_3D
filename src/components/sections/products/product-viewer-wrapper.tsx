"use client";

import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { VARIANTS } from "@/config/animations";
import type { ProductItem } from "@/types";

const ProductViewerScene = dynamic(() => import("./product-viewer-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border border-brand-primary/30 animate-pulse" />
    </div>
  ),
});

interface ProductViewerWrapperProps {
  product: ProductItem;
  inView?: boolean;
}

export default function ProductViewerWrapper({
  product,
  inView = true,
}: ProductViewerWrapperProps) {
  return (
    <div className="relative">
      <div
        className="relative w-full aspect-square rounded-3xl overflow-hidden border border-[var(--border)]"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${product.color}0d 0%, var(--bg) 70%)`,
        }}
      >
        <motion.div
          key={`glow-${product.id}`}
          className="absolute inset-0 rounded-3xl pointer-events-none z-10"
          animate={{
            boxShadow: `inset 0 0 60px ${product.color}18, 0 0 40px ${product.color}10`,
          }}
          transition={{ duration: 0.6 }}
        />

        <ProductViewerScene
          productId={product.id}
          color={product.color}
          frameloop={inView ? "always" : "never"}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            className="absolute bottom-5 left-5 right-5 z-20"
            variants={VARIANTS.fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
          >
            <div className="glass rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                {product.tagline}
              </span>
              <span
                className="text-xs font-mono font-medium"
                style={{ color: product.color }}
              >
                ● Live 3D
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="absolute -bottom-6 left-[10%] right-[10%] h-12 blur-xl rounded-full opacity-30 pointer-events-none"
        style={{ background: product.color }}
        aria-hidden="true"
      />
    </div>
  );
}
