interface StarRowProps {
  size?: number;
  className?: string;
}

/** Five filled stars, decorative (the numeric rating is always shown as text next to it). */
export function StarRow({ size = 14, className = '' }: StarRowProps) {
  return (
    <span aria-hidden="true" className={`inline-flex items-center gap-[2px] ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.5l2.6 5.36 5.9.86-4.27 4.15 1 5.87L10 14.98l-5.23 2.76 1-5.87L1.5 7.72l5.9-.86L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}
