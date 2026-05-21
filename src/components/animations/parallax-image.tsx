"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, registerGSAPPlugins } from "@/lib/gsap/config";
import { cn } from "@/lib/utils";
import type { ParallaxImageProps } from "@/types";

/**
 * ParallaxImage — wraps next/image with a GSAP ScrollTrigger
 * parallax effect. The image moves at `speed` × scroll distance
 * in the chosen `direction`.
 *
 * @example
 * <ParallaxImage src="/hero.jpg" alt="Hero" speed={0.4} direction="up"
 *   width={1920} height={1080} />
 */
export default function ParallaxImage({
  src,
  alt,
  speed = 0.4,
  direction = "up",
  offset = 15,
  className,
  width,
  height,
  priority = false,
}: ParallaxImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const image = imageRef.current;
    if (!wrap || !image) return undefined;

    registerGSAPPlugins();

    // Determine axis and sign
    const isVertical = direction === "up" || direction === "down";
    const sign = direction === "up" || direction === "left" ? -1 : 1;
    const distance = `${sign * offset * speed * 100}%`;

    // Scale image slightly so parallax doesn't expose edges
    gsap.set(image, { scale: 1.15 });

    const anim = gsap.fromTo(
      image,
      isVertical
        ? { yPercent: -offset * speed }
        : { xPercent: -offset * speed },
      {
        [isVertical ? "yPercent" : "xPercent"]: offset * speed,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    return () => {
      anim.kill();
    };
  }, [direction, offset, speed]);

  return (
    <div ref={wrapRef} className={cn("relative overflow-hidden", className)}>
      <div ref={imageRef} className="w-full h-full">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
