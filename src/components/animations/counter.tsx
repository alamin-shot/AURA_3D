"use client";

import { useRef, useEffect } from "react";
import { useInView } from "framer-motion";
import { gsap, registerGSAPPlugins } from "@/lib/gsap/config";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

interface CounterProps {
  from?: number;
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  // ✅ Added style prop
  style?: CSSProperties;
  onComplete?: () => void;
}

export default function Counter({
  from = 0,
  to,
  duration = 2,
  suffix = "",
  prefix = "",
  decimals = 0,
  className,
  style,
  onComplete,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isInView || animated.current) return;

    registerGSAPPlugins();
    animated.current = true;

    const obj = { value: from };

    gsap.to(obj, {
      value: to,
      duration,
      ease: "power2.out",
      onUpdate() {
        const formatted =
          decimals > 0
            ? obj.value.toFixed(decimals)
            : Math.round(obj.value).toString();
        el.textContent = `${prefix}${formatted}${suffix}`;
      },
      onComplete() {
        const formatted = decimals > 0 ? to.toFixed(decimals) : to.toString();
        el.textContent = `${prefix}${formatted}${suffix}`;
        onComplete?.();
      },
    });
  }, [isInView]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span
      ref={ref}
      className={cn("tabular-nums", className)}
      style={style}
      aria-label={`${prefix}${to}${suffix}`}
    >
      {prefix}
      {from}
      {suffix}
    </span>
  );
}
