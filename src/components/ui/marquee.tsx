import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  direction?: "left" | "right";
  gap?: number;
  pauseOnHover?: boolean;
  className?: string;
}

/**
 * SERVER COMPONENT — infinite CSS-animation marquee.
 * Pure markup, zero hooks. Animation is CSS keyframes from globals.css.
 */
export default function Marquee({
  children,
  speed = 30,
  direction = "left",
  gap = 48,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  const trackStyle: React.CSSProperties = {
    gap: `${gap}px`,
    animationName: "marquee",
    animationDuration: `${speed}s`,
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
    animationDirection: direction === "right" ? "reverse" : "normal",
  };

  return (
    <div
      className={cn("relative overflow-hidden flex", className)}
      style={{
        maskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
        style={trackStyle}
      >
        <div className="flex shrink-0 items-center" style={{ gap: `${gap}px` }}>
          {children}
        </div>
        {/* Clone — aria-hidden so screen readers skip the duplicate */}
        <div
          className="flex shrink-0 items-center"
          style={{ gap: `${gap}px` }}
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
