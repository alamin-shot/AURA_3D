"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap, registerGSAPPlugins } from "@/lib/gsap/config";
import { useCursorContext } from "@/context/cursor-context";
import { cn } from "@/lib/utils";

/**
 * CLIENT — interactive film player mockup.
 * Owns play state, cursor variant changes, and GSAP entrance animation.
 * Replace the placeholder with a real <video> or YouTube embed when ready.
 */
export default function ExperienceFilm() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { setVariant, setText } = useCursorContext();

  // GSAP entrance — scale up from slightly smaller
  useEffect(() => {
    registerGSAPPlugins();
    const el = containerRef.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { scale: 0.96, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      },
    );
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    setVariant("button");
    setText(isPlaying ? "pause" : "play");
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setVariant("default");
    setText("");
  };

  const handleToggle = () => setIsPlaying((p) => !p);

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-3xl overflow-hidden cursor-pointer group"
      style={{ aspectRatio: "16/9" }}
      onClick={handleToggle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="button"
      aria-label={isPlaying ? "Pause brand film" : "Play brand film"}
      aria-pressed={isPlaying}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleToggle()}
    >
      {/* ── Cinematic background (replace with <video> tag) ── */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background: `
            radial-gradient(ellipse 60% 80% at 30% 50%, rgba(121,40,202,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 70% 40%, rgba(255,0,110,0.2) 0%, transparent 60%),
            radial-gradient(ellipse 40% 50% at 50% 80%, rgba(0,245,212,0.15) 0%, transparent 60%),
            #080810
          `,
        }}
        aria-hidden="true"
      >
        {/* Scan line grid overlay */}
        <div className="absolute inset-0 scan-lines opacity-40" />

        {/* Animated atmospheric particles */}
        <FilmParticles />

        {/* Letterbox bars */}
        <div className="absolute top-0 inset-x-0 h-[6%] bg-black" aria-hidden />
        <div
          className="absolute bottom-0 inset-x-0 h-[6%] bg-black"
          aria-hidden
        />

        {/* Film grain (SVG inline) */}
        <svg
          className="absolute inset-0 w-full h-full animate-noise opacity-[0.04]"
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
      </div>

      {/* ── Play / Pause button ─────────────────────── */}
      <AnimatePresence mode="wait">
        {!isPlaying && (
          <motion.div
            key="play"
            className="absolute inset-0 flex items-center justify-center z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className={cn(
                "relative w-20 h-20 rounded-full flex items-center justify-center",
                "bg-white/10 border border-white/20 backdrop-blur-sm",
              )}
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              {/* Pulse ring */}
              <span
                className="absolute inset-0 rounded-full border border-white/30 animate-pulse-ring"
                aria-hidden="true"
              />
              <span className="text-white text-2xl ml-1" aria-hidden="true">
                ▶
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Playback progress bar ────────────────────── */}
      {isPlaying && (
        <motion.div
          className="absolute bottom-[6%] inset-x-6 h-px bg-white/20 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="h-full bg-brand-primary origin-left"
            animate={{ scaleX: [0, 1] }}
            transition={{ duration: 252, ease: "linear" }} // 4:12 = 252s
          />
        </motion.div>
      )}

      {/* ── Bottom overlay: title + duration ─────────── */}
      <motion.div
        className="absolute bottom-[6%] inset-x-0 px-8 pb-6 z-10"
        animate={{ opacity: isPlaying ? 0 : isHovered ? 1 : 0.7 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/50 mb-1">
              AURA Official
            </p>
            <p className="text-sm font-display font-medium text-white">
              The Anatomy of Sound — Official Film
            </p>
          </div>
          <span className="text-xs font-mono text-white/50 pb-0.5">4:12</span>
        </div>
      </motion.div>

      {/* ── Top-right: LIVE badge ────────────────────── */}
      <div className="absolute top-5 right-5 z-10">
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-white/60 tracking-widest uppercase">
          <span
            className="w-1.5 h-1.5 rounded-full bg-brand-secondary animate-pulse"
            aria-hidden
          />
          4K · HDR
        </span>
      </div>
    </div>
  );
}

/** CSS-animated floating dots inside the film frame */
function FilmParticles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    size: 1 + (i % 3),
    left: `${(i * 37 + 11) % 100}%`,
    top: `${(i * 53 + 7) % 100}%`,
    delay: `${(i * 0.4) % 3}s`,
    dur: `${4 + (i % 4)}s`,
    color:
      i % 3 === 0
        ? "var(--brand-primary)"
        : i % 3 === 1
          ? "var(--brand-plasma)"
          : "var(--brand-secondary)",
  }));

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-float opacity-40"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: p.left,
            top: p.top,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        />
      ))}
    </div>
  );
}
