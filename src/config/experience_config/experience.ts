export const FILM_DATA = {
  title: "The Anatomy of Sound — Official Film",
  duration: "0:12",
  videoSrc: "/aura-brand-film.mp4",
  poster: "/poster.jpg",
  runtimeSeconds: 12,
} as const;

export const FILM_STATS = [
  { value: "12", label: "Film runtime" },
  { value: "4K", label: "Production quality" },
  { value: "2022", label: "First prototype" },
  { value: "Osaka", label: "Where it began" },
] as const;
