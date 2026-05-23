const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  size: 1 + (i % 3),
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  delay: `${(i * 0.4) % 3}s`,
  dur: `${4 + (i % 4)}s`,
  color:
    i % 3 === 0
      ? "var(--brand-primary)"
      : i % 3 === 1
        ? "var(--brand-plasma)"
        : "var(--brand-secondary)",
}));

export default function FilmParticles() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-float opacity-30"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        />
      ))}
    </div>
  );
}
