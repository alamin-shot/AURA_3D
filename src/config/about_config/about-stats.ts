import type { StatItem } from "@/types";

export const STATS_DATA: StatItem[] = [
  { value: "48", label: "Hours battery life", suffix: "h" },
  { value: "40", label: "Frequency response", suffix: "kHz" },
  { value: "0.2", label: "Audio latency", suffix: "ms" },
  { value: "99", label: "Noise cancellation", suffix: "%" },
];

export const STAT_META = [
  {
    color: "text-brand-primary",
    border: "border-brand-primary/25",
    bg: "bg-brand-primary/5",
    line: "bg-brand-primary",
    stroke: "#00f5d4",
    glow: "rgba(0,245,212,0.12)",
  },
  {
    color: "text-brand-plasma",
    border: "border-brand-plasma/25",
    bg: "bg-brand-plasma/5",
    line: "bg-brand-plasma",
    stroke: "#7928ca",
    glow: "rgba(121,40,202,0.12)",
  },
  {
    color: "text-brand-secondary",
    border: "border-brand-secondary/25",
    bg: "bg-brand-secondary/5",
    line: "bg-brand-secondary",
    stroke: "#ff006e",
    glow: "rgba(255,0,110,0.12)",
  },
  {
    color: "text-brand-accent",
    border: "border-brand-accent/25",
    bg: "bg-brand-accent/5",
    line: "bg-brand-accent",
    stroke: "#f8c200",
    glow: "rgba(248,194,0,0.12)",
  },
] as const;
