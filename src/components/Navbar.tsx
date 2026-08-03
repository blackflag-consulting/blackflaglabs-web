import { useEffect, useState } from 'react'
import { navItems, site } from '../data/content'
import { useScrolled } from '../hooks/useScrolled'
import { BrandMark } from './icons/BrandMark'

const MOBILE_NAV_ID = 'mobile-nav'

export function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    // The panel is hidden above the mobile breakpoint, so close it rather than
    // leaving the body scroll locked by an invisible menu.
    const desktop = window.matchMedia('(min-width: 768px)')
    const onBreakpointChange = () => setOpen(false)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpointChange)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpointChange)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-line bg-ink/80 backdrop-blur-xl'
          : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          className="group flex items-center gap-1.5 rounded-sm"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="text-brand h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="text-brand font-semibold tracking-tight">
            {site.name}
          </span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted-bright hover:text-brand rounded-sm transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={MOBILE_NAV_ID}
          onClick={() => setOpen((value) => !value)}
          className="text-brand hover:border-line-bright border-line -mr-2 rounded-lg border p-2 transition-colors md:hidden"
        >
          <span className="sr-only">
            {open ? 'Close navigation menu' : 'Open navigation menu'}
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            role="presentation"
            aria-hidden="true"
            className="h-5 w-5"
          >
            {open ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
            )}
          </svg>
        </button>
      </div>

      <div
        id={MOBILE_NAV_ID}
        hidden={!open}
        className="border-line bg-ink border-t md:hidden"
      >
        <nav aria-label="Main" className="px-6 py-4">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-muted-bright hover:text-brand block rounded-sm py-3 text-base transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
