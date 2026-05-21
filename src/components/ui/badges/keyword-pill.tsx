import { cn } from "@/lib/utils";

const ACCENT_COLORS = ["#00f5d4", "#7928ca", "#ff006e", "#f8c200"] as const;

interface KeywordPillProps {
  label: string;
  colorIndex: number;
  ghost?: boolean;
}

export default function KeywordPill({
  label,
  colorIndex,
  ghost = false,
}: KeywordPillProps) {
  const color = ACCENT_COLORS[colorIndex % ACCENT_COLORS.length];

  return (
    <span
      className={cn(
        "flex-shrink-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest",
        ghost
          ? "border border-[var(--border)] text-[var(--text-muted)]"
          : "border",
      )}
      style={
        ghost
          ? undefined
          : { borderColor: `${color}30`, color, background: `${color}0a` }
      }
    >
      <span
        className="w-1 h-1 rounded-full flex-shrink-0"
        style={{
          background: ghost ? "var(--text-muted)" : color,
          opacity: 0.6,
        }}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
