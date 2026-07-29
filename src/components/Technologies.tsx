import { platforms, techBadges, technologiesNote } from '../data/content'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { CloudMark } from './icons/CloudMarks'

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
                <span className="text-muted transition-colors duration-300 group-hover:text-white">
                  <CloudMark id={platform.id} />
                </span>
                <h3 className="mt-6 text-lg">{platform.name}</h3>
                <p className="text-accent-bright mt-1.5 text-xs font-medium tracking-[0.18em] uppercase">
                  {platform.abbreviation}
                </p>
                <p className="mt-4 text-sm leading-relaxed">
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
