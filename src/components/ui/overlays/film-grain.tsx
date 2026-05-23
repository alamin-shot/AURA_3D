export default function FilmGrain({ opacity = 0.03 }: { opacity?: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full animate-noise pointer-events-none"
      style={{ opacity }}
      aria-hidden
    >
      <filter id="film-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="4"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#film-grain)" />
    </svg>
  );
}
