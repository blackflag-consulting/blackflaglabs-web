import { about } from '../data/content'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function About() {
  return (
    <Section
      id="about"
      title={about.title}
      centered
      className="border-line bg-ink-elevated border-y"
    >
      <Reveal>
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed">
          {about.body}
        </p>
      </Reveal>
    </Section>
  )
}
