interface SparklineProps {
  stroke: string;
  index: number;
}

const PATHS = [
  "M0,22 C8,20 14,14 20,10 C26,6 32,4 40,1",
  "M0,20 C8,17 14,11 20,7 C26,3 32,1 40,0",
  "M0,2  C8,5  14,10 20,14 C26,18 32,21 40,23",
  "M0,24 C8,19 14,12 20,7  C26,3  32,1  40,0",
] as const;

export default function Sparkline({ stroke, index }: SparklineProps) {
  const d = PATHS[index];

  return (
    <svg width="100%" height="22" viewBox="0 0 40 24" preserveAspectRatio="none" aria-hidden="true">
      <path d={`${d} L40,24 L0,24 Z`} fill={stroke} opacity="0.12" />
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}