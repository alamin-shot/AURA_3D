"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import HUDCorners from "@/components/ui/svgs/hud-corners";
import { cn } from "@/lib/utils";

const HeroThreeScene = dynamic(() => import("./hero-three-scene"), {
  ssr: false,
  loading: () => null,
});

interface HeroBackgroundProps {
  className?: string;
}

export default function HeroBackground({ className }: HeroBackgroundProps) {
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "100px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div className="absolute inset-0 z-0">
        <HeroThreeScene frameloop={inView ? "always" : "never"} />
      </div>

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, rgba(8,8,16,0.55) 65%, rgba(8,8,16,0.85) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-64 z-[2]"
        style={{
          background: "linear-gradient(to top, var(--bg) 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-40 z-[2]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,8,16,0.6) 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-[1] opacity-15 animate-gradient-shift"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 80% at 20% 40%, #7928ca 0%, transparent 60%), radial-gradient(ellipse 40% 60% at 80% 70%, #ff006e 0%, transparent 60%)",
          backgroundSize: "200% 200%",
        }}
      />
      <div
        className="absolute inset-x-0 z-[3] h-[2px] animate-scan opacity-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand-primary), transparent)",
        }}
      />

      <HUDCorners />
    </div>
  );
}
