import { services } from '../data/content'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { ServiceIcon } from './icons/ServiceIcons'

export function Services() {
  return (
    <Section id="services" title="What We Do">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service, index) => (
          <li key={service.id}>
            <Reveal delay={index * 70} className="h-full">
              <article className="group border-line bg-surface hover:border-accent/40 hover:bg-surface-hover flex h-full flex-col rounded-xl border p-6 transition-colors duration-300">
                <span className="bg-accent/10 text-accent-bright ring-accent/20 group-hover:bg-accent/20 mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg ring-1 transition-colors duration-300">
                  <ServiceIcon id={service.id} />
                </span>
                <h3 className="text-base font-semibold">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed">
                  {service.description}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
