
import { BRAND } from "@/config/brand";
import ContactForm from "./contact-form";

/**
 * SERVER COMPONENT — static layout, contact info, decorative elements.
 * Only the form itself is a client component.
 */
export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative section-padding overflow-hidden bg-[var(--bg-secondary)]"
      aria-label="Contact AURA"
    >
      {/* Static top border */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand-accent), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Static background glow */}
      <div
        className="absolute bottom-0 right-0 w-[40vw] h-[50vh] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 100% 100%, rgba(248,194,0,0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-aura relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] xl:grid-cols-[1fr_560px] gap-16 xl:gap-24 items-start">
          {/* ── Left: static contact info ─────────── */}
          <div>
            <span className="inline-block mb-5 text-xs font-mono tracking-[0.2em] uppercase text-brand-accent">
              — Get in Touch
            </span>

            <h2
              className="font-display font-bold text-[var(--text-primary)] leading-tight mb-6"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)" }}
            >
              Let`s build
              <br />
              <span className="text-gradient-full">something</span>
              <br />
              extraordinary.
            </h2>

            <p className="text-[var(--text-secondary)] leading-loose text-base mb-10 max-w-sm">
              Press enquiries, wholesale partnerships, or just want to know more
              about the science behind AURA — we want to hear from you.
            </p>

            {/* Static contact details */}
            <div className="flex flex-col gap-6">
              {[
                { label: "Email", value: BRAND.email, icon: "✉" },
                { label: "Twitter", value: "@aura_audio", icon: "◈" },
                { label: "Location", value: "Osaka · Tokyo · NYC", icon: "◎" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span
                    className="w-10 h-10 rounded-xl border border-brand-accent/25 bg-brand-accent/8 flex items-center justify-center text-brand-accent text-sm flex-shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm text-[var(--text-primary)] font-medium">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: client form ────────────────── */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
