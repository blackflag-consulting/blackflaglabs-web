import { useEffect, useRef, useState } from 'react'

/**
 * Content should never be left hidden, so anyone who cannot or should not get
 * the animation starts out already revealed: users asking for reduced motion,
 * and browsers without IntersectionObserver.
 */
const startsRevealed = () => {
  if (typeof window === 'undefined') return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  return !('IntersectionObserver' in window)
}

/** Reveals an element the first time it scrolls into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(startsRevealed)

  useEffect(() => {
    if (isVisible) return

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          setIsVisible(true)
          // Reveals are one-way, so stop watching once it has fired.
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible])

  return { ref, isVisible }
}
