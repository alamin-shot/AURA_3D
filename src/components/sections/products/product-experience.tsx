"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ProductTabs from "./product-tabs";
import ProductDetail from "./product-detail";
import type { ProductItem } from "@/types";
import ProductViewerWrapper from "./product-viewer-wrapper";

export default function ProductExperience({
  products,
}: {
  products: ProductItem[];
}) {
  const [activeId, setActiveId] = useState(products[0].id);
  const active = products.find((p) => p.id === activeId) ?? products[0];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_520px] gap-12 xl:gap-16 items-start">
      <div className="flex flex-col">
        <ProductTabs
          products={products}
          activeId={activeId}
          activeColor={active.color}
          onSelect={setActiveId}
        />
        <AnimatePresence mode="wait">
          <ProductDetail key={active.id} product={active} />
        </AnimatePresence>
      </div>
      <div>
        <ProductViewerWrapper product={active} />
      </div>
    </div>
  );
}
