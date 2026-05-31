"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import ProductTabs from "./product-tabs";
import ProductDetail from "./product-detail";
import type { ProductItem } from "@/types";
import dynamic from "next/dynamic";

const ProductViewerWrapper = dynamic(() => import("./product-viewer-wrapper"), {
  ssr: false,
});

export default function ProductExperience({ products }: { products: ProductItem[] }) {
  const [activeId, setActiveId] = useState(products[0].id);
  const [inView, setInView] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const active = products.find((p) => p.id === activeId) ?? products[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView) {
      setHasLoadedOnce(true);
    }
  }, [inView]);

  return (
    <div ref={sectionRef} className="grid grid-cols-1 xl:grid-cols-[1fr_520px] gap-12 xl:gap-16 items-start">
      <div className="flex flex-col">
        <ProductTabs products={products} activeId={activeId} activeColor={active.color} onSelect={setActiveId} />
        <AnimatePresence mode="wait">
          <ProductDetail key={active.id} product={active} />
        </AnimatePresence>
      </div>
      <div className="min-h-[400px]">
        {hasLoadedOnce ? (
          <ProductViewerWrapper product={active} inView={inView} />
        ) : (
          <ViewerPlaceholder />
        )}
      </div>
    </div>
  );
}

function ViewerPlaceholder() {
  return (
    <div className="w-full aspect-square rounded-3xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-2 border-brand-primary/30 animate-pulse" />
    </div>
  );
}