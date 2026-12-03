export function TikTokIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13.5 3.5v11a4 4 0 1 1-4-4" />
      <path d="M13.5 3.5c.4 2.9 2.4 4.8 5.5 5.2" />
    </svg>
  )
}
