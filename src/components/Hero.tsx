import { hero } from '../data/content'
import { Reveal } from './Reveal'
import { GridBackdrop } from './illustrations/GridBackdrop'
import { HeroGraphic } from './illustrations/HeroGraphic'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative overflow-hidden px-6 pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <GridBackdrop glowX="72%" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <Reveal>
            <p className="border-line bg-surface/60 text-muted-bright inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium">
              <span className="bg-accent h-1.5 w-1.5 rounded-full" />
              {hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="home-heading"
              className="mt-7 bg-gradient-to-br from-white via-white to-white/55 bg-clip-text text-4xl leading-[1.08] font-semibold text-transparent sm:text-5xl lg:text-6xl"
            >
              {hero.headline}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              {hero.subheadline}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={hero.primaryCta.href}
                className="bg-accent hover:bg-accent-bright inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium text-white shadow-[0_0_40px_-10px_rgba(59,130,246,0.75)] transition-colors"
              >
                {hero.primaryCta.label}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="presentation"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" />
                </svg>
              </a>
              <a
                href={hero.secondaryCta.href}
                className="border-line hover:border-line-bright hover:bg-surface inline-flex items-center justify-center rounded-lg border bg-white/[0.02] px-6 py-3 text-sm font-medium text-white transition-colors"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="mx-auto w-full max-w-md lg:max-w-none">
          <HeroGraphic />
        </Reveal>
      </div>
    </section>
  )
}
