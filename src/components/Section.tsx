import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  eyebrow?: string
  description?: string
  children: ReactNode
  className?: string
  /** Centers the heading block, used by the About and Contact sections. */
  centered?: boolean
}

export function Section({
  id,
  title,
  eyebrow,
  description,
  children,
  className = '',
  centered = false,
}: SectionProps) {
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`px-6 py-24 sm:py-32 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className={centered ? 'text-center' : undefined}>
          {eyebrow && (
            <p className="text-accent mb-4 text-sm font-medium tracking-[0.2em] uppercase">
              {eyebrow}
            </p>
          )}
          <h2
            id={headingId}
            className="text-3xl leading-tight sm:text-4xl md:text-5xl"
          >
            {title}
          </h2>
          {description && (
            <p
              className={`mt-5 text-lg leading-relaxed ${
                centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
              }`}
            >
              {description}
            </p>
          )}
        </div>
        <div className="mt-14 sm:mt-16">{children}</div>
      </div>
    </section>
  )
}
