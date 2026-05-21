interface HUDCornersProps {
  size?: number;
  thick?: number;
  color?: string;
  opacity?: number;
}

export default function HUDCorners({
  size = 24,
  thick = 1.5,
  color = "var(--brand-primary)",
  opacity = 0.5,
}: HUDCornersProps) {
  const positions = ["tl", "tr", "bl", "br"] as const;

  return (
    <>
      {positions.map((pos) => {
        const isTop = pos.startsWith("t");
        const isLeft = pos.endsWith("l");

        return (
          <div
            key={pos}
            className="absolute w-10 h-10 z-[4]"
            style={{
              top: isTop ? "1.5rem" : "auto",
              bottom: !isTop ? "1.5rem" : "auto",
              left: isLeft ? "1.5rem" : "auto",
              right: !isLeft ? "1.5rem" : "auto",
              opacity,
            }}
          >
            <span
              style={{
                position: "absolute",
                width: thick,
                height: size,
                background: color,
                top: isTop ? 0 : "auto",
                bottom: !isTop ? 0 : "auto",
                left: isLeft ? 0 : "auto",
                right: !isLeft ? 0 : "auto",
              }}
            />
            <span
              style={{
                position: "absolute",
                width: size,
                height: thick,
                background: color,
                top: isTop ? 0 : "auto",
                bottom: !isTop ? 0 : "auto",
                left: isLeft ? 0 : "auto",
                right: !isLeft ? 0 : "auto",
              }}
            />
          </div>
        );
      })}
    </>
  );
}
