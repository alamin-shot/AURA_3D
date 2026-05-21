import { PRODUCTS } from "@/config/brand";
import ProductExperience from "./product-experience";

/**
 * SERVER COMPONENT — renders the static shell and heading,
 * then passes serialisable product data down to the client
 * boundary (ProductExperience) which owns all interactivity.
 */
export default function ProductsSection() {
  return (
    <section
      id="products"
      className="relative section-padding overflow-hidden bg-[var(--bg)]"
      aria-label="Our products"
    >
      {/* Static decorative grid */}
      <div
        className="absolute inset-0 bg-grid opacity-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Static radial glow */}
      <div
        className="absolute top-0 right-0 w-[50vw] h-[60vh] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(121,40,202,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-aura relative z-10">
        {/* ── Static section header ─────────────────── */}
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

        {/* ── Client boundary: all selection + 3D interactivity ── */}
        <ProductExperience products={[...PRODUCTS]} />
      </div>
    </section>
  );
}
