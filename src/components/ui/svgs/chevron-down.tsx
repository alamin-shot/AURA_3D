interface ChevronDownProps {
  className?: string;
  opacity?: number;
}

export default function ChevronDown({
  className,
  opacity = 1,
}: ChevronDownProps) {
  return (
    <svg
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      <path
        d="M1 1L5 5L9 1"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
