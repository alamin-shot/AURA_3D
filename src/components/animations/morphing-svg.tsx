"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { gsap, ScrollTrigger, registerGSAPPlugins } from "@/lib/gsap/config";
import { cn } from "@/lib/utils";
import type { MorphingSVGProps } from "@/types";

export default function MorphingSVG({
  paths,
  duration = 1.2,
  trigger = "auto",
  className,
  fill = "currentColor",
  stroke = "none",
  strokeWidth = 0,
  viewBox = "0 0 200 200",
}: MorphingSVGProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const indexRef = useRef(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [hovered, setHovered] = useState(false);

  const morphToNext = useCallback(() => {
    const el = pathRef.current;
    if (!el || paths.length < 2) return;
    indexRef.current = (indexRef.current + 1) % paths.length;
    gsap.to(el, {
      attr: { d: paths[indexRef.current] },
      duration,
      ease: "power2.inOut",
    });
  }, [paths, duration]);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;

    registerGSAPPlugins();
    gsap.set(el, { attr: { d: paths[0] } });

    if (trigger === "auto") {
      tlRef.current = gsap.timeline({ repeat: -1 });
      paths.forEach((p, i) => {
        if (i === 0) return;
        tlRef
          .current!.to(el, { attr: { d: p }, duration, ease: "power2.inOut" })
          .to({}, { duration: 0.5 });
      });
      tlRef.current.to(el, {
        attr: { d: paths[0] },
        duration,
        ease: "power2.inOut",
      });
    }

    if (trigger === "scroll") {
      // ✅ Use already-imported ScrollTrigger — no require()
      const st = ScrollTrigger.create({
        trigger: svgRef.current,
        start: "top 80%",
        onEnter: morphToNext,
      });
      return () => st.kill();
    }

    return () => {
      tlRef.current?.kill();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (trigger !== "hover" || !hovered) return;
    morphToNext();
  }, [hovered, trigger, morphToNext]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-full", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d={paths[0]}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}
