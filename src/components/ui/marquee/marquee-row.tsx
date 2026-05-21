import KeywordPill from "@/components/ui/badges/keyword-pill";

interface MarqueeRowProps {
  items: readonly string[];
  speed: number;
  reverse?: boolean;
  delay?: number;
  ghost?: boolean;
}

export default function MarqueeRow({
  items,
  speed,
  reverse,
  delay,
  ghost,
}: MarqueeRowProps) {
  return (
    <div
      className="flex gap-3 mb-3 last:mb-0"
      style={{
        animation: `marquee ${speed}s linear infinite${reverse ? " reverse" : ""}`,
        width: "max-content",
        willChange: "transform",
        ...(delay ? { animationDelay: `${delay}s` } : {}),
      }}
    >
      {items.map((kw, i) => (
        <KeywordPill key={i} label={kw} colorIndex={i % 4} ghost={ghost} />
      ))}
    </div>
  );
}
