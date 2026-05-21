import { cn } from "@/lib/utils";
import type {
  ReactNode,
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
} from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-brand-primary text-brand-void hover:bg-brand-primary/90",
  secondary: "bg-brand-secondary text-white hover:bg-brand-secondary/90",
  ghost:
    "bg-white/5 text-[var(--text-primary)] hover:bg-white/10 border border-[var(--border)]",
  outline:
    "bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary/10",
  danger:
    "bg-brand-secondary/10 border border-brand-secondary/40 text-brand-secondary hover:bg-brand-secondary/20",
};

const SIZES: Record<ButtonSize, string> = {
  xs: "px-3 py-1 text-xs gap-1.5",
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-6 py-2.5 text-sm gap-2",
  lg: "px-8 py-3.5 text-base gap-2.5",
  xl: "px-10 py-4 text-lg gap-3",
};

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  fullWidth?: boolean;
  rounded?: "sm" | "md" | "full";
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a"; href: string };

type Props = ButtonProps | AnchorProps;

const ROUNDED = { sm: "rounded-lg", md: "rounded-xl", full: "rounded-full" };

/**
 * SERVER COMPONENT — base button/anchor with variant + size system.
 * For buttons needing magnetic / GSAP effects, use MagneticButton instead.
 * This component has zero JavaScript — it's pure semantic HTML.
 */
export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  fullWidth = false,
  rounded = "full",
  as,
  ...props
}: Props) {
  const classes = cn(
    "inline-flex items-center justify-center font-medium tracking-wide",
    "transition-all duration-300",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
    "disabled:opacity-40 disabled:cursor-not-allowed",
    VARIANTS[variant],
    SIZES[size],
    ROUNDED[rounded],
    fullWidth && "w-full",
    className,
  );

  if (as === "a") {
    const { href, ...rest } = props as AnchorProps;
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
