import type { ReactNode, ElementType } from "react";

// ─── Animation Types ─────────────────────────────────────────────────────────

export type AnimationType =
  | "fadeUp"
  | "fadeIn"
  | "slideLeft"
  | "slideRight"
  | "scaleUp"
  | "rotateIn"
  | "blurIn";

export type ParallaxDirection = "up" | "down" | "left" | "right";

export type TextRevealType = "words" | "chars" | "lines" | "scramble";

export type MovementPattern = "drift" | "orbit" | "pulse" | "wave" | "vortex";

export type CursorVariant =
  | "default"
  | "text"
  | "link"
  | "button"
  | "drag"
  | "hidden";

// ─── Component Prop Types ────────────────────────────────────────────────────

export interface AnimatedSectionProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  once?: boolean;
  as?: ElementType;
}

export interface TextRevealProps {
  text: string;
  type?: TextRevealType;
  stagger?: number;
  delay?: number;
  duration?: number;
  className?: string;
  as?: ElementType;
  onComplete?: () => void;
}

export interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number;
  direction?: ParallaxDirection;
  offset?: number;
  className?: string;
  width: number;
  height: number;
  priority?: boolean;
}

export interface MorphingSVGProps {
  paths: string[];
  duration?: number;
  trigger?: "scroll" | "hover" | "auto";
  className?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  viewBox?: string;
}

// ─── Three.js Component Types ────────────────────────────────────────────────

export interface ThreeSceneProps {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number };
  controls?: boolean;
  dpr?: number | [number, number];
  frameloop?: "always" | "demand" | "never";
}

export interface FloatingObjectProps {
  scale?: number | [number, number, number];
  rotationSpeed?: number;
  position?: [number, number, number];
  color?: string;
  emissive?: string;
  wireframe?: boolean;
}

export interface ParticleFieldProps {
  count?: number;
  colors?: string[];
  movementPattern?: MovementPattern;
  size?: number;
  spread?: number;
  speed?: number;
}

// ─── Contact Form ────────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactApiResponse {
  success: boolean;
  message: string;
}

// ─── Brand Data ──────────────────────────────────────────────────────────────

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  price: string;
  description: string;
  features: string[];
  color: string;
  accentColor: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface StatItem {
  value: string;
  label: string;
  suffix?: string;
}

// ─── Hook Return Types ───────────────────────────────────────────────────────

export interface UseCursorReturn {
  cursorVariant: CursorVariant;
  setCursorVariant: (variant: CursorVariant) => void;
  cursorText: string;
  setCursorText: (text: string) => void;
}

export interface UseScrollProgressReturn {
  scrollY: number;
  scrollProgress: number;
  direction: "up" | "down";
  isAtTop: boolean;
  isAtBottom: boolean;
}
