import { useEffect, useState } from 'react'

/**
 * Tracks whether the page has scrolled past `threshold` pixels, used to swap
 * the header from transparent to its blurred state.
 */
export function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold)

    // Run once in case the page loads already scrolled, e.g. on a hash link.
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [threshold])

  return scrolled
}
