export default function LetterboxBars({ height = "6%" }: { height?: string }) {
  return (
    <>
      <div
        className="absolute top-0 inset-x-0 bg-black/80"
        style={{ height }}
        aria-hidden
      />
      <div
        className="absolute bottom-0 inset-x-0 bg-black/80"
        style={{ height }}
        aria-hidden
      />
    </>
  );
}
