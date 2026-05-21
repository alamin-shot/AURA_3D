import type { Variants, Transition } from "framer-motion";

// ─── Framer Motion Variants ─────────────────────────────────────────────────

export const VARIANTS: Record<string, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.82 },
    visible: { opacity: 1, scale: 1 },
  },
  rotateIn: {
    hidden: { opacity: 0, rotateX: 45, perspective: 800 },
    visible: { opacity: 1, rotateX: 0 },
  },
  blurIn: {
    hidden: { opacity: 0, filter: "blur(24px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  },
  // Stagger container
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.15 },
    },
  },
  // Child item for stagger
  item: {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
};

// ─── Transition Presets ─────────────────────────────────────────────────────

export const TRANSITIONS: Record<string, Transition> = {
  page: {
    duration: 0.65,
    ease: [0.43, 0.13, 0.23, 0.96],
  },
  spring: {
    type: "spring",
    stiffness: 280,
    damping: 28,
  },
  springGentle: {
    type: "spring",
    stiffness: 100,
    damping: 20,
  },
  smooth: {
    duration: 0.45,
    ease: [0.6, 0.01, 0, 0.9],
  },
  snappy: {
    duration: 0.25,
    ease: [0.16, 1, 0.3, 1],
  },
};

// ─── GSAP Easing Strings ────────────────────────────────────────────────────

export const EASING = {
  smooth: "power2.out",
  power: "power3.out",
  expo: "expo.out",
  elastic: "elastic.out(1, 0.3)",
  back: "back.out(1.7)",
  sine: "sine.inOut",
  circ: "circ.out",
  custom: "aura.smooth", // registered in gsap/config.ts
} as const;

// ─── GSAP Scroll Defaults ───────────────────────────────────────────────────

export const SCROLL_CONFIG = {
  start: "top 85%",
  end: "bottom 15%",
  scrub: false,
  markers: false,
  toggleActions: "play none none reverse",
} as const;

// ─── Default Values ─────────────────────────────────────────────────────────

export const ANIMATION_DEFAULTS = {
  duration: 0.85,
  delay: 0,
  stagger: 0.08,
  threshold: 0.2,
  ease: EASING.power,
} as const;
