"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useCursorContext } from "@/context/cursor-context";
import { TRANSITIONS } from "@/config/animations";
import type { ProductItem } from "@/types";

interface ProductTabsProps {
  products: ProductItem[];
  activeId: string;
  activeColor: string;
  onSelect: (id: string) => void;
}

export default function ProductTabs({
  products,
  activeId,
  activeColor,
  onSelect,
}: ProductTabsProps) {
  const { onMouseEnterButton, onMouseLeaveButton } = useCursorContext();

  return (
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
          onClick={() => onSelect(p.id)}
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
              style={{ background: activeColor }}
              transition={TRANSITIONS.spring}
            />
          )}
          <span className="relative z-10">{p.name}</span>
        </button>
      ))}
    </div>
  );
}
