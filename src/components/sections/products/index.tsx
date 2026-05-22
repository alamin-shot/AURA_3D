import { PRODUCTS } from "@/config/brand";
import ProductExperience from "./product-experience";

export default function ProductsSection() {
  return (
    <section
      id="products"
      className="relative section-padding overflow-hidden bg-[var(--bg)]"
      aria-label="Our products"
    >
      <div
        className="absolute inset-0 bg-grid opacity-10 pointer-events-none"
        aria-hidden="true"
      />
      <div className="container-aura relative z-10">
        <div className="mb-20 max-w-2xl">
          <span className="inline-block mb-5 text-xs font-mono tracking-[0.2em] uppercase text-brand-primary">
            — The Collection
          </span>
          <h2
            className="font-display font-bold leading-tight mb-6"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)" }}
          >
            <span className="text-[var(--text-primary)]">Sound, </span>
            <span className="text-gradient-primary">distilled</span>
            <span className="text-[var(--text-primary)]">.</span>
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed text-base md:text-lg max-w-xl">
            Three flagship products. One uncompromising standard. Each crafted
            to redefine what you believe audio can do.
          </p>
        </div>
        <ProductExperience products={[...PRODUCTS]} />
      </div>
    </section>
  );
}
