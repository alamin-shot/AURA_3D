import type { NavItem, ProductItem, TestimonialItem, StatItem } from "@/types";

export const BRAND = {
  name: "AURA",
  tagline: "Sound Beyond Perception",
  description:
    "Experience audio that transcends the physical world. AURA engineers the frontier of sound — where quantum acoustics meets human consciousness.",
  year: "2024",
  email: "hello@aura-audio.com",
  social: {
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Products", href: "#products" },
  { label: "Experience", href: "#experience" },
  { label: "Technology", href: "#technology" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "aura-x1",
    name: "AURA X1",
    tagline: "Neural Headphone",
    price: "$899",
    description:
      "AI-driven adaptive noise cancellation that learns your sonic fingerprint. Titanium frame. 48-hour playtime. Zero latency at 20Hz–40kHz.",
    features: [
      "Neural ANC",
      "48h Battery",
      "Titanium Build",
      "Spatial Audio",
      "20Hz–40kHz",
    ],
    color: "#00f5d4",
    accentColor: "#080810",
  },
  {
    id: "aura-sphere",
    name: "SPHERE",
    tagline: "Immersive Speaker",
    price: "$1,299",
    description:
      "Omnidirectional holographic sound engine. Room-mapping acoustics reconfigure your space into a concert hall in real time.",
    features: [
      "360° Audio",
      "Room Mapping",
      "Holographic Field",
      "Wi-Fi 6",
      "Matter Protocol",
    ],
    color: "#7928ca",
    accentColor: "#ffffff",
  },
  {
    id: "aura-pulse",
    name: "PULSE",
    tagline: "Biometric Earbuds",
    price: "$449",
    description:
      "In-ear biometric sensors sync audio output to your heart rate and cognitive state — music that breathes with you.",
    features: [
      "Biometric Sync",
      "Cognitive Audio",
      "Health Monitor",
      "12h Battery",
      "IPX8 Rated",
    ],
    color: "#ff006e",
    accentColor: "#ffffff",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "1",
    quote:
      "AURA X1 fundamentally changed how I experience music. It's not listening — it's inhabiting sound.",
    author: "Mia Nakamura",
    role: "Composer",
    company: "Berlin Philharmonic",
  },
  {
    id: "2",
    quote:
      "The SPHERE fills my studio with a spatial field that has no precedent in consumer audio. Extraordinary.",
    author: "Theo Laurent",
    role: "Music Producer",
    company: "Domino Records",
  },
  {
    id: "3",
    quote:
      "PULSE knows when I'm deep in flow state and adjusts the soundscape autonomously. It feels alive.",
    author: "Zara Ahmed",
    role: "Creative Director",
    company: "Wired Magazine",
  },
];

export const STATS: StatItem[] = [
  { value: "48", label: "Hours battery life", suffix: "h" },
  { value: "40", label: "Frequency response", suffix: "kHz" },
  { value: "0.2", label: "Audio latency", suffix: "ms" },
  { value: "99", label: "Noise cancellation", suffix: "%" },
];
