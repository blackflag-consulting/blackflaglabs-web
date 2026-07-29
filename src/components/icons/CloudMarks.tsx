import type { ReactNode } from 'react'
import type { PlatformId } from '../../data/content'

/**
 * Simplified monochrome marks for the three cloud platforms, drawn in
 * `currentColor`. These are deliberately abstract geometric stand-ins rather
 * than reproductions of the vendors' trademarked logos; each card pairs the
 * mark with the platform's full name, which carries the recognition.
 */
const MARKS: Record<PlatformId, ReactNode> = {
  // Ascending capacity bars over a curved throughput sweep.
  aws: (
    <>
      <g fill="currentColor">
        <rect x="5" y="11" width="2.6" height="6" rx="1" />
        <rect x="10.7" y="8" width="2.6" height="9" rx="1" />
        <rect x="16.4" y="5" width="2.6" height="12" rx="1" />
      </g>
      <path
        d="M2.5 19.4c6 3.2 13.5 3 19-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>
  ),
  // Managed platform: a cloud outline.
  gcp: (
    <path
      d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  ),
  // Two facets meeting at an apex, echoing the platform's two-tone wordmark.
  azure: (
    <g fill="currentColor">
      <path d="M12 3.5 4.5 20.5h4.4L12 11.7Z" fillOpacity="0.55" />
      <path d="M12 3.5l7.5 17h-4.4L12 11.7Z" />
    </g>
  ),
}

export function CloudMark({ id }: { id: PlatformId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      role="presentation"
      aria-hidden="true"
      className="h-9 w-9"
    >
      {MARKS[id]}
    </svg>
  )
}
