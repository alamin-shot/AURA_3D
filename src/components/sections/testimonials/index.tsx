import { TESTIMONIALS } from "@/config/brand";
import TestimonialSlider from "./testimonial-slider";

/**
 * SERVER COMPONENT — static heading + passes data to client slider.
 */
export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative section-padding bg-[var(--bg)] overflow-hidden"
      aria-label="What people say about AURA"
    >
      {/* Static top decorative line */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand-secondary), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="container-aura">
        {/* Static header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block mb-4 text-xs font-mono tracking-[0.2em] uppercase text-brand-secondary">
              — Human Reviews
            </span>
            <h2
              className="font-display font-bold text-[var(--text-primary)] leading-tight"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
            >
              Heard by the
              <br />
              <span className="text-gradient-secondary">best ears</span> on
              earth.
            </h2>
          </div>

          <p className="text-sm text-[var(--text-muted)] font-mono max-w-xs sm:text-right leading-relaxed">
            Trusted by composers, producers, and creative directors across 40
            countries.
          </p>
        </div>

        {/* Client drag slider */}
        <TestimonialSlider testimonials={[...TESTIMONIALS]} />
      </div>
    </section>
  );
}
