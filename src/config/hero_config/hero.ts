export const HERO_LINES = [
  { text: "SOUND", variant: "solid" },
  { text: "BEYOND", variant: "gradient" },
  { text: "PERCEPTION", variant: "stroke" },
] as const;

export const HERO_METRICS = [
  { label: "Latency", value: "0.2ms", color: "text-brand-primary" },
  { label: "Freq Range", value: "40kHz", color: "text-brand-plasma" },
  { label: "Battery", value: "48h", color: "text-brand-secondary" },
  { label: "ANC", value: "99%", color: "text-brand-accent" },
] as const;

export const THREE_OBJECTS = [
  {
    shape: "sphere" as const,
    color: "#00f5d4",
    emissive: "#002a22",
    position: [2.8, 0.2, -1] as [number, number, number],
    scale: 1.5,
    rotationSpeed: 0.3,
    distort: 0.45,
    floatAmplitude: 0.4,
    floatSpeed: 1,
  },
  {
    shape: "sphere" as const,
    color: "#7928ca",
    emissive: "#1a0033",
    position: [-3.2, -0.5, -2] as [number, number, number],
    scale: 0.9,
    rotationSpeed: 0.5,
    distort: 0.6,
    floatAmplitude: 0.3,
    floatSpeed: 1.4,
  },
  {
    shape: "torus" as const,
    color: "#ff006e",
    emissive: "#330011",
    position: [-1.5, 2.2, -3] as [number, number, number],
    scale: 0.6,
    rotationSpeed: 0.7,
    distort: 0.2,
    floatAmplitude: 0.5,
    floatSpeed: 0.8,
    wireframe: true,
  },
] as const;
