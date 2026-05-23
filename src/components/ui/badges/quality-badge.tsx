interface QualityBadgeProps {
  label?: string;
  pulse?: boolean;
}

export default function QualityBadge({
  label = "4K · HDR",
  pulse = true,
}: QualityBadgeProps) {
  return (
    <div className="absolute top-5 right-5 z-10">
      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-white/60 tracking-widest uppercase">
        {pulse && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-brand-secondary animate-pulse"
            aria-hidden
          />
        )}
        {label}
      </span>
    </div>
  );
}
