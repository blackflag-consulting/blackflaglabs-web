import { platforms, techBadges, technologiesNote } from '../data/content'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Technologies() {
  return (
    <Section
      id="technologies"
      title="Cloud Platforms"
      className="border-line border-t"
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {platforms.map((platform, index) => (
          <li key={platform.id}>
            <Reveal delay={index * 90} className="h-full">
              <article className="group border-line bg-surface hover:border-line-bright hover:bg-surface-hover flex h-full flex-col rounded-xl border p-7 transition-colors duration-300">
                {/* The h3 carries the platform name, so the display
                    abbreviation is decorative and hidden from screen
                    readers to avoid announcing the brand twice. */}
                <span
                  aria-hidden="true"
                  className="group-hover:text-accent-bright text-4xl font-semibold tracking-tight text-white/20 transition-colors duration-300"
                >
                  {platform.abbreviation}
                </span>
                <h3 className="mt-6 text-lg">{platform.name}</h3>
                <p className="mt-3 text-sm leading-relaxed">
                  {platform.description}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16 text-center">
        <p className="mx-auto max-w-2xl text-base">{technologiesNote}</p>
      </Reveal>

      <Reveal delay={80}>
        <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
          {techBadges.map((badge) => (
            <li key={badge}>
              <span className="border-line bg-surface/70 text-muted-bright hover:border-accent/40 inline-flex rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-300 hover:text-white">
                {badge}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
