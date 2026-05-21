export const ABOUT_FEATURES = [
  {
    number: "01",
    title: "Neural Adaptive Technology",
    description:
      "Our AI studies your listening profile and reconfigures acoustic output in real time — sound that learns you.",
    color: "text-brand-primary",
    border: "border-brand-primary/25",
    bg: "bg-brand-primary/5",
    glow: "rgba(0,245,212,0.1)",
    stroke: "#00f5d4",
  },
  {
    number: "02",
    title: "Quantum Acoustic Engine",
    description:
      "A proprietary driver array achieves 20Hz–40kHz response with zero harmonic distortion at full amplitude.",
    color: "text-brand-plasma",
    border: "border-brand-plasma/25",
    bg: "bg-brand-plasma/5",
    glow: "rgba(121,40,202,0.1)",
    stroke: "#7928ca",
  },
  {
    number: "03",
    title: "Biometric Audio Sync",
    description:
      "Heart rate, stress levels, and brainwave state modulate the sound environment automatically.",
    color: "text-brand-secondary",
    border: "border-brand-secondary/25",
    bg: "bg-brand-secondary/5",
    glow: "rgba(255,0,110,0.1)",
    stroke: "#ff006e",
  },
  {
    number: "04",
    title: "Spatial Audio Matrix",
    description:
      "360° holographic sound fields reconstruct any acoustic environment with centimetre-precise positioning.",
    color: "text-brand-accent",
    border: "border-brand-accent/25",
    bg: "bg-brand-accent/5",
    glow: "rgba(248,194,0,0.1)",
    stroke: "#f8c200",
  },
] as const;

export type AboutFeature = (typeof ABOUT_FEATURES)[number];
