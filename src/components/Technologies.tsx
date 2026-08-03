import { platforms, techBadges, technologiesNote } from '../data/content'
import { Section } from './Section'

export function Technologies() {
  return (
    <Section
      id="technologies"
      title="Cloud Platforms"
      className="border-line border-t"
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {platforms.map((platform) => (
          <li key={platform.id}>
            <article className="group border-line bg-surface hover:border-line-bright hover:bg-surface-hover flex h-full flex-col rounded-xl border p-7 transition-colors duration-300">
              {/* The h3 carries the platform name, so the display
                  abbreviation is decorative and hidden from screen
                  readers to avoid announcing the brand twice. */}
              <span
                aria-hidden="true"
                className="text-brand/15 group-hover:text-accent-bright text-4xl font-semibold tracking-tight transition-colors duration-300"
              >
                {platform.abbreviation}
              </span>
              <h3 className="mt-6 text-lg">{platform.name}</h3>
              <p className="mt-3 text-sm leading-relaxed">
                {platform.description}
              </p>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-16 text-center">
        <p className="mx-auto max-w-2xl text-base">{technologiesNote}</p>
      </div>

      <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
        {techBadges.map((badge) => (
          <li key={badge}>
            <span className="border-line bg-surface/70 text-muted-bright hover:border-accent/40 hover:text-brand inline-flex rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-300">
              {badge}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
