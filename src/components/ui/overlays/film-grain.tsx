export default function FilmGrain({ opacity = 0.03 }: { opacity?: number }) {
  const svgNoise = `url("data:image/svg+xml,%3Csvg viewBox='0 0 150 150' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

  return (
    <div
      className="absolute inset-0 w-full h-full animate-noise pointer-events-none"
      style={{
        backgroundImage: svgNoise,
        backgroundRepeat: "repeat",
        opacity,
      }}
      aria-hidden
    />
  );
}
