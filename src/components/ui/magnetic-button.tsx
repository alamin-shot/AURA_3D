"use client";

import { type ReactNode } from "react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";
import { useCursorContext } from "@/context/cursor-context";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  as?: "button" | "a";
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

const VARIANT_STYLES = {
  primary:
    "bg-brand-primary text-brand-void font-semibold hover:bg-brand-primary/90",
  secondary:
    "bg-brand-secondary text-white font-semibold hover:bg-brand-secondary/90",
  ghost:
    "bg-white/5 text-[var(--text-primary)] hover:bg-white/10 border border-[var(--border)]",
  outline:
    "bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary/10",
};

const SIZE_STYLES = {
  sm: "px-5 py-2 text-sm",
  md: "px-7 py-3 text-sm",
  lg: "px-10 py-4 text-base",
};

/**
 * MagneticButton — a button that magnetically follows the cursor
 * using GSAP spring physics. Integrates with cursor context.
 */
export default function MagneticButton({
  children,
  className,
  strength = 0.35,
  onClick,
  href,
  as: Tag = "button",
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic({ strength });
  const { onMouseEnterButton, onMouseLeaveButton } = useCursorContext();

  const handleMouseEnter = () => {
    onMouseEnterButton();
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    onMouseLeave();
    onMouseLeaveButton();
  };

  const classes = cn(
    "relative inline-flex items-center justify-center rounded-full",
    "transition-all duration-300 tracking-wide",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
    "disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  );

  const commonProps = {
    ref: ref as React.RefObject<HTMLButtonElement & HTMLAnchorElement>,
    className: classes,
    onMouseMove,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    "aria-label": ariaLabel,
  };

  if (Tag === "a" && href) {
    return (
      <a href={href} {...commonProps} onClick={onClick}>
        <span className="relative z-10 flex justify-center items-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button {...commonProps} type={type} disabled={disabled} onClick={onClick}>
      {/* Shimmer layer */}
      <span
        className="absolute inset-0 rounded-full overflow-hidden"
        aria-hidden="true"
      >
        <span className="absolute -inset-full top-0 block h-full w-1/2 z-10 transform -skew-x-12 bg-white/10 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer" />
      </span>
      <span className="relative z-10 flex justify-center items-center gap-2">
        {children}
      </span>
    </button>
  );
}
