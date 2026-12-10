export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <circle cx="32" cy="22" r="7" className="fill-primary-foreground" />
      <path
        d="M10 38c7-6 15-6 22 0s15 6 22 0"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-teal-soft"
      />
      <path
        d="M10 50c7-6 15-6 22 0s15 6 22 0"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-primary-foreground"
      />
    </svg>
  );
}
