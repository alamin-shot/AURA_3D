import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      // ─── Brand Colours ──────────────────────────────────────────
      colors: {
        brand: {
          primary: "#00f5d4",
          secondary: "#ff006e",
          accent: "#f8c200",
          void: "#080810",
          nebula: "#1a0533",
          plasma: "#7928ca",
          surface: "#0d0d1a",
        },
      },

      // ─── Font Families ──────────────────────────────────────────
      fontFamily: {
        display: ["var(--font-display)", ...defaultTheme.fontFamily.sans],
        body: ["var(--font-body)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
      },

      // ─── Custom Spacing Scale ───────────────────────────────────
      spacing: {
        "4.5": "1.125rem",
        "13": "3.25rem",
        "15": "3.75rem",
        "17": "4.25rem",
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
        "68": "17rem",
        "76": "19rem",
        "84": "21rem",
        "88": "22rem",
        "92": "23rem",
        "100": "25rem",
        "104": "26rem",
        "112": "28rem",
        "120": "30rem",
        "128": "32rem",
        "144": "36rem",
        "160": "40rem",
      },

      // ─── Typography Scale ────────────────────────────────────────
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.6rem" }],
        "5xl": ["3rem", { lineHeight: "1.1" }],
        "6xl": ["3.75rem", { lineHeight: "1.05" }],
        "7xl": ["4.5rem", { lineHeight: "1" }],
        "8xl": ["6rem", { lineHeight: "0.95" }],
        "9xl": ["8rem", { lineHeight: "0.9" }],
        "10xl": ["10rem", { lineHeight: "0.88" }],
        "11xl": ["12rem", { lineHeight: "0.85" }],
      },

      // ─── Letter Spacing ──────────────────────────────────────────
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
        tight: "-0.01em",
        normal: "0em",
        wide: "0.04em",
        wider: "0.08em",
        widest: "0.16em",
        display: "0.25em",
        ultra: "0.4em",
      },

      // ─── Line Heights ────────────────────────────────────────────
      lineHeight: {
        "0": "0",
        "3.5": "0.875rem",
        none: "1",
        tight: "1.1",
        snug: "1.25",
        normal: "1.5",
        relaxed: "1.7",
        loose: "2",
      },

      // ─── Border Radius ───────────────────────────────────────────
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
        "6xl": "3rem",
        blob: "60% 40% 30% 70% / 60% 30% 70% 40%",
      },

      // ─── Custom max-widths ───────────────────────────────────────
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
        "10xl": "112rem",
      },

      // ─── Z-Index ─────────────────────────────────────────────────
      zIndex: {
        "-1": "-1",
        "1": "1",
        "2": "2",
        "3": "3",
        "60": "60",
        "70": "70",
        "80": "80",
        "90": "90",
        "100": "100",
        "9000": "9000",
        "9998": "9998",
        "9999": "9999",
      },

      // ─── Backdrop Blur ───────────────────────────────────────────
      backdropBlur: {
        xs: "2px",
        "4xl": "72px",
      },

      // ─── Box Shadows ─────────────────────────────────────────────
      boxShadow: {
        "glow-primary":
          "0 0 30px rgba(0,245,212,0.18), 0 0 70px rgba(0,245,212,0.08)",
        "glow-secondary":
          "0 0 30px rgba(255,0,110,0.18), 0 0 70px rgba(255,0,110,0.08)",
        "glow-plasma":
          "0 0 30px rgba(121,40,202,0.18), 0 0 70px rgba(121,40,202,0.08)",
        "glow-accent":
          "0 0 30px rgba(248,194,0,0.18), 0 0 70px rgba(248,194,0,0.08)",
        "inner-glow": "inset 0 0 40px rgba(0,245,212,0.08)",
        glass:
          "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        card: "0 4px 24px rgba(0,0,0,0.3)",
        "card-hover": "0 12px 40px rgba(0,0,0,0.4)",
        nav: "0 1px 0 rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.3)",
      },

      // ─── Transitions ─────────────────────────────────────────────
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "expo-in": "cubic-bezier(0.7, 0, 0.84, 0)",
        "expo-inout": "cubic-bezier(0.87, 0, 0.13, 1)",
        "quart-out": "cubic-bezier(0.25, 1, 0.5, 1)",
        "back-out": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.6, 0.01, 0, 0.9)",
      },

      transitionDuration: {
        "0": "0ms",
        "50": "50ms",
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "900": "900ms",
        "1200": "1200ms",
        "1500": "1500ms",
        "2000": "2000ms",
      },

      // ─── Animations ──────────────────────────────────────────────
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "float-fast": "float 3.5s ease-in-out infinite",
        glow: "glow-pulse 2.5s ease-in-out infinite",
        scan: "scan 5s linear infinite",
        noise: "noise 0.4s steps(1) infinite",
        marquee: "marquee 25s linear infinite",
        "marquee-slow": "marquee 45s linear infinite",
        "marquee-fast": "marquee 15s linear infinite",
        "spin-slow": "spin 14s linear infinite",
        "spin-slower": "spin 22s linear infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.215,0.61,0.355,1) infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "morph-blob": "morph-blob 10s ease-in-out infinite",
        orbit: "orbit 12s linear infinite",
        "orbit-reverse": "orbit 18s linear infinite reverse",
        shimmer: "shimmer 2.2s linear infinite",
        blink: "blink 1.2s step-start infinite",
        "scroll-hint": "scroll-pulse 2s ease-in-out infinite",
        draw: "draw-line 2s ease-out forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "slide-up": "slide-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
      },

      // ─── Keyframes ───────────────────────────────────────────────
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-22px)" },
        },
        "glow-pulse": {
          "0%,100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        noise: {
          "0%,100%": { transform: "translate(0,0)" },
          "20%": { transform: "translate(-2%,-3%)" },
          "40%": { transform: "translate(2%,1%)" },
          "60%": { transform: "translate(-1%,3%)" },
          "80%": { transform: "translate(3%,-2%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "gradient-shift": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "80%,100%": { transform: "scale(2.4)", opacity: "0" },
        },
        "morph-blob": {
          "0%,100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "25%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
          "50%": { borderRadius: "50% 60% 30% 60% / 30% 60% 70% 40%" },
          "75%": { borderRadius: "60% 30% 60% 40% / 70% 40% 30% 70%" },
        },
        orbit: {
          from: { transform: "rotate(0deg) translateX(120px) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(120px) rotate(-360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        blink: {
          "0%,49%": { opacity: "1" },
          "50%,100%": { opacity: "0" },
        },
        "scroll-pulse": {
          "0%,100%": { opacity: "0.3", transform: "scaleY(0.85)" },
          "50%": { opacity: "1", transform: "scaleY(1)" },
        },
        "draw-line": {
          from: { strokeDashoffset: "1000" },
          to: { strokeDashoffset: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(32px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },

      // ─── Background sizes ────────────────────────────────────────
      backgroundSize: {
        "size-200": "200% 200%",
        "size-400": "400% 400%",
      },

      // ─── Aspect Ratios ───────────────────────────────────────────
      aspectRatio: {
        "4/3": "4 / 3",
        "3/2": "3 / 2",
        "2/3": "2 / 3",
        "9/16": "9 / 16",
        golden: "1.618 / 1",
      },
    },
  },
  plugins: [],
};

export default config;
