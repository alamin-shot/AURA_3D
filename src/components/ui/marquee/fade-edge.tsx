interface FadeEdgeProps {
  side: "left" | "right";
}

export default function FadeEdge({ side }: FadeEdgeProps) {
  return (
    <div
      className={`absolute inset-y-0 ${side === "left" ? "left-0" : "right-0"} w-24 z-10 pointer-events-none`}
      style={{
        background: `linear-gradient(to ${side === "left" ? "right" : "left"}, var(--bg), transparent)`,
      }}
      aria-hidden="true"
    />
  );
}
