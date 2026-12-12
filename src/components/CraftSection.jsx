import { CRAFT_PILLARS } from '../data/portfolioData'
import { AtelierHeading, Reveal, SpotlightCard } from './MotionPrimitives'

export default function CraftSection() {
  return (
    <section
      id="philosophy"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <AtelierHeading
        index="03"
        label="Atelier Principles"
        title="Crafted with"
        accent="Distinction"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CRAFT_PILLARS.map((pillar, i) => (
          <Reveal key={pillar.number} delay={i * 0.1}>
            <SpotlightCard className="h-full p-7 shadow-[var(--shadow-ambient)]">
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl italic text-gold-shimmer">
                  {pillar.number}.
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
                  Ethos
                </span>
              </div>
              <h3 className="mt-5 font-serif text-2xl font-medium text-[var(--text-primary)]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {pillar.body}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
