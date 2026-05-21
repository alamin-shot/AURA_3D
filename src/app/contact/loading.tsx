import { BRAND } from "@/config/brand";

export default function ContactLoading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[var(--bg)]"
      role="status"
      aria-label="Loading contact page"
    >
      <div className="flex flex-col items-center gap-6 text-center">
        {/* Brand wordmark */}
        <p className="font-display text-2xl font-bold tracking-[0.25em] text-[var(--text-primary)]">
          {BRAND.name}
          <span className="text-brand-primary">.</span>
        </p>

        {/* Skeleton shimmer for the contact form */}
        <div
          className="w-[min(480px,90vw)] flex flex-col gap-4"
          aria-hidden="true"
        >
          {/* Two half-width fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="h-11 rounded-xl bg-[var(--surface)] animate-pulse" />
            <div
              className="h-11 rounded-xl bg-[var(--surface)] animate-pulse"
              style={{ animationDelay: "0.1s" }}
            />
          </div>
          {/* Full-width subject */}
          <div
            className="h-11 rounded-xl bg-[var(--surface)] animate-pulse"
            style={{ animationDelay: "0.15s" }}
          />
          {/* Textarea */}
          <div
            className="h-28 rounded-xl bg-[var(--surface)] animate-pulse"
            style={{ animationDelay: "0.2s" }}
          />
          {/* Submit */}
          <div
            className="h-12 rounded-2xl bg-[var(--surface)] animate-pulse"
            style={{ animationDelay: "0.25s" }}
          />
        </div>

        <p className="text-xs font-mono text-[var(--text-muted)] tracking-widest animate-pulse">
          Loading…
        </p>
      </div>
    </div>
  );
}
