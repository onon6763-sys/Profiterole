interface BrandMarkProps {
  className?: string;
}

/**
 * Refined geometric monogram inspired by a classic croquembouche profiterole tower.
 */
export function BrandMark({ className = 'w-10 h-10' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <circle cx="32" cy="18" r="3.4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="27.2" cy="27.2" r="3.6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="36.8" cy="27.2" r="3.6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="22.4" cy="36.8" r="3.8" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="36.8" r="3.8" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="41.6" cy="36.8" r="3.8" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M14 45.5H50"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M20 49H44"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
