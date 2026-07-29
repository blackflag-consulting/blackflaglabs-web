export function BrandMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      role="presentation"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 2.5v19"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M6.5 3.5h11.8l-2.6 4 2.6 4H6.5Z" fill="currentColor" />
    </svg>
  )
}
