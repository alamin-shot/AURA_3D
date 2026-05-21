import ExperienceFilm from "./experience-film";

/**
 * SERVER COMPONENT — cinematic brand film section static shell.
 * All interactivity (play state, cursor change, parallax) lives
 * in ExperienceFilm (CLIENT).
 */
export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative section-padding overflow-hidden bg-[var(--bg-secondary)]"
      aria-label="Brand experience"
    >
      {/* Top gradient fade */}
      <div
        className="absolute top-0 inset-x-0 h-48 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, var(--bg), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-48 pointer-events-none"
        style={{
          background: "linear-gradient(to top, var(--bg), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="container-aura relative z-10">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span
            className="h-px w-16 bg-brand-secondary opacity-50"
            aria-hidden="true"
          />
          <span className="text-xs font-mono tracking-[0.22em] uppercase text-brand-secondary">
            Brand Film
          </span>
        </div>

        {/* Static headline */}
        <div className="max-w-3xl mb-12">
          <h2
            className="font-display font-bold leading-[0.94] mb-6"
            style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}
          >
            <span className="text-[var(--text-primary)]">Sound is not </span>
            <span className="text-gradient-secondary">heard.</span>
            <br />
            <span className="text-[var(--text-primary)]">It is </span>
            <span
              style={{
                WebkitTextStroke:
                  "clamp(1px, 0.15vw, 2px) var(--brand-secondary)",
                color: "transparent",
              }}
            >
              experienced.
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base leading-relaxed max-w-lg">
            Four minutes inside the AURA design process — from anechoic chamber
            to final product. Turn the volume up.
          </p>
        </div>

        {/* Interactive film player — client component */}
        <ExperienceFilm />

        {/* Static bottom stat strip */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 border-t border-[var(--border)]">
          {[
            { value: "4:12", label: "Film runtime" },
            { value: "4K", label: "Production quality" },
            { value: "2022", label: "First prototype" },
            { value: "Osaka", label: "Where it began" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
                {s.value}
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-widest">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
