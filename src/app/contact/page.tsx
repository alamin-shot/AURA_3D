import type { Metadata } from "next";
import ContactSection from "@/components/sections/contact";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: `Contact — ${BRAND.name}`,
  description: `Get in touch with the ${BRAND.name} team. Press enquiries, wholesale partnerships, or technical support.`,
  openGraph: {
    title: `Contact — ${BRAND.name}`,
    description: `Reach the ${BRAND.name} team directly.`,
  },
};

/**
 * SERVER — standalone /contact route.
 * Reuses the ContactSection component (server shell + client form).
 * Navigation + Footer come from layout.tsx automatically.
 */
export default function ContactPage() {
  return (
    <>
      {/* Page hero header */}
      <div className="relative pt-36 pb-12 overflow-hidden bg-[var(--bg)]">
        {/* Subtle radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(248,194,0,0.06) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="container-aura relative z-10">
          <span className="inline-block mb-4 text-xs font-mono tracking-[0.22em] uppercase text-brand-accent">
            — Contact
          </span>
          <h1
            className="font-display font-bold text-[var(--text-primary)] leading-tight"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
          >
            Let`s connect.
          </h1>
          <p className="mt-4 text-[var(--text-secondary)] text-lg max-w-md leading-relaxed">
            We read every message personally. Response time: typically under 24
            hours.
          </p>
        </div>
      </div>

      {/* Full contact section */}
      <ContactSection />

      {/* FAQ strip */}
      <FaqStrip />
    </>
  );
}

function FaqStrip() {
  const faqs = [
    {
      q: "Where do you ship?",
      a: "We ship to 60+ countries. Free tracked shipping on orders over $200.",
    },
    {
      q: "What is your return policy?",
      a: "30-day no-questions-asked returns. We cover return shipping within the US, EU, and UK.",
    },
    {
      q: "Do you offer wholesale pricing?",
      a: "Yes — contact us at hello@aura-audio.com with your business details for a custom quote.",
    },
    {
      q: "Are firmware updates free?",
      a: "Always. Every AURA product receives OTA firmware updates for the lifetime of the device.",
    },
  ];

  return (
    <section
      className="section-padding bg-[var(--bg)]"
      aria-label="Frequently asked questions"
    >
      <div className="container-aura max-w-3xl">
        <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-10">
          Common questions
        </h2>
        <dl className="flex flex-col divide-y divide-[var(--border)]">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="py-6 grid grid-cols-1 sm:grid-cols-[1fr_1.4fr] gap-4"
            >
              <dt className="text-sm font-semibold text-[var(--text-primary)] font-display">
                {faq.q}
              </dt>
              <dd className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {faq.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
