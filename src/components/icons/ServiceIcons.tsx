import type { ReactNode } from 'react'
import type { ServiceId } from '../../data/content'

/**
 * Line icons for the services grid, keyed by service id. Each is decorative:
 * the card title supplies the accessible name.
 */
const PATHS: Record<ServiceId, ReactNode> = {
  architecture: (
    <>
      <rect x="9" y="3" width="6" height="5" rx="1.5" />
      <rect x="2" y="16" width="6" height="5" rx="1.5" />
      <rect x="16" y="16" width="6" height="5" rx="1.5" />
      <path d="M12 8v3.5M5 16v-2.5h14V16" />
    </>
  ),
  iac: (
    <>
      <rect x="2.5" y="3.5" width="19" height="17" rx="2.5" />
      <path d="M2.5 8.5h19" />
      <path d="M9 12.5 6.5 15 9 17.5M15 12.5 17.5 15 15 17.5M13 12l-2 6" />
    </>
  ),
  migration: (
    <>
      <rect x="2" y="6" width="7" height="12" rx="2" />
      <rect x="15" y="6" width="7" height="12" rx="2" />
      <path d="M10 12h4.5M12.5 9.8 14.8 12l-2.3 2.2" />
    </>
  ),
  devops: (
    <path d="M4.5 12a3.75 3.75 0 0 1 3.75-3.75c2.8 0 4.7 7.5 7.5 7.5a3.75 3.75 0 0 0 0-7.5c-2.8 0-4.7 7.5-7.5 7.5A3.75 3.75 0 0 1 4.5 12Z" />
  ),
  observability: <path d="M2.5 12.5h4l2.2-5.5 3.3 11 2.2-5.5h6.3" />,
  optimization: (
    <>
      <path d="M3.5 18a8.5 8.5 0 1 1 17 0" />
      <path d="M16 10.5 12.4 16" />
      <circle cx="12" cy="18" r="1.6" />
    </>
  ),
  security: (
    <>
      <path d="M12 21.5s7.5-3.75 7.5-9.5V5.2L12 2.5 4.5 5.2v6.8c0 5.75 7.5 9.5 7.5 9.5Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  // An isometric block, echoing the planes in the hero illustration.
  blockchain: (
    <>
      <path d="M12 2.6 20.6 7.3v9.4L12 21.4 3.4 16.7V7.3Z" />
      <path d="M3.4 7.3 12 12l8.6-4.7" />
      <path d="M12 12v9.4" />
    </>
  ),
}

export function ServiceIcon({ id }: { id: ServiceId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="presentation"
      aria-hidden="true"
      className="h-6 w-6"
    >
      {PATHS[id]}
    </svg>
  )
}
