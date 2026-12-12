import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Expand, Sparkles } from 'lucide-react'
import { OWNER_PROFILE, STUDIO_VENTURE } from '../data/portfolioData'
import {
  AtelierHeading,
  GlareTiltCard,
  MagneticButton,
  Reveal,
  SILK_EASE,
} from './MotionPrimitives'

export default function CanvasCodeSection({ onInspectImage }) {
  const [activeId, setActiveId] = useState(STUDIO_VENTURE.pillars[0].id)
  const activePillar =
    STUDIO_VENTURE.pillars.find((p) => p.id === activeId) || STUDIO_VENTURE.pillars[0]

  return (
    <section
      id="canvas-and-code"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <AtelierHeading
        index="01"
        label="Co-Owned Venture"
        title="Co-Owner of"
        accent="Canvas & Code"
      />

      {/* High-Contrast Bordeaux & Burnished Gold Luxury Showcase Stage */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] border border-[var(--border-gold)] bg-gradient-to-br from-[var(--bg-panel)] via-[#1C0D12] to-[var(--bg-panel-deep)] p-6 text-[var(--text-on-panel)] shadow-[var(--shadow-luxury)] sm:p-10 lg:p-12">
          {/* Ambient Gold & Bordeaux Glow Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#DCB873]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#8F3545]/25 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Second Attached Pic with 3D Glare Frame */}
            <div className="lg:col-span-6">
              <GlareTiltCard className="overflow-hidden rounded-[22px] border border-[#DCB873]/40 bg-[#090708] shadow-2xl">
                <div
                  onClick={() =>
                    onInspectImage({
                      src: OWNER_PROFILE.canvasPosterUrl,
                      title: 'Canvas & Code — Websites, Posters & Banners',
                      subtitle: 'Co-owned studio offering bespoke design in an affordable range.',
                      url: STUDIO_VENTURE.url,
                    })
                  }
                  className="group relative cursor-pointer overflow-hidden"
                >
                  <motion.img
                    src={OWNER_PROFILE.canvasPosterUrl}
                    alt="Canvas and Code poster showcasing websites, posters, and banners at affordable rates"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.7, ease: SILK_EASE }}
                    className="h-auto w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onInspectImage({
                        src: OWNER_PROFILE.canvasPosterUrl,
                        title: 'Canvas & Code — Websites, Posters & Banners',
                        subtitle: 'Co-owned studio offering bespoke design in an affordable range.',
                        url: STUDIO_VENTURE.url,
                      })
                    }}
                    aria-label="Inspect Canvas and Code poster"
                    className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#DCB873]/50 bg-black/75 px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#FAF5EC] backdrop-blur-md transition-colors hover:bg-[#DCB873] hover:text-[#0B0807] cursor-pointer"
                  >
                    <Expand size={12} />
                    <span>Inspect Graphic</span>
                  </button>
                </div>
              </GlareTiltCard>
            </div>

            {/* Right: Studio Narrative & Animated Pillars */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCB873]/40 bg-[#DCB873]/10 px-4 py-1.5 font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#F0D092]">
                <Sparkles size={12} />
                <span>Websites · Posters · Banners</span>
              </div>

              <h3 className="mt-5 font-serif text-3xl font-normal leading-snug text-[#FAF5EC] sm:text-4xl">
                “{STUDIO_VENTURE.motto}”
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#D8CFC3] sm:text-[15.5px]">
                {STUDIO_VENTURE.description}
              </p>

              {/* Interactive Service Tabs */}
              <div className="mt-7 flex flex-wrap gap-2">
                {STUDIO_VENTURE.pillars.map((pillar) => {
                  const isActive = pillar.id === activeId
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveId(pillar.id)}
                      className={`relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#0B0807]'
                          : 'border border-white/15 text-[#D8CFC3] hover:border-[#DCB873]/60 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="studioServicePill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#DCB873] to-[#F0D092]"
                        />
                      )}
                      <span className="relative z-10">
                        {pillar.index} · {pillar.title}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Animated Crossfade Detail Card */}
              <div className="mt-4 min-h-[130px] rounded-2xl border border-white/12 bg-black/30 p-5 backdrop-blur-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: SILK_EASE }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-serif text-2xl text-[#FAF5EC]">{activePillar.title}</h4>
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#DCB873]">
                        {activePillar.subtitle}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CFC5B8]">
                      {activePillar.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Promises Grid */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {STUDIO_VENTURE.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-[#F4EDE2]"
                  >
                    <CheckCircle2 size={13} className="shrink-0 text-[#DCB873]" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <MagneticButton
                  href={STUDIO_VENTURE.url}
                  external
                  className="!bg-gradient-to-r !from-[#DCB873] !to-[#F0D092] !text-[#0B0807] !border-[#DCB873]"
                >
                  <span>Visit Canvas &amp; Code</span>
                  <ArrowUpRight size={14} />
                </MagneticButton>
                <a
                  href="#contact"
                  className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#E7D8BE] underline decoration-[#DCB873]/60 underline-offset-4 transition-colors hover:text-[#F0D092]"
                >
                  Request Affordable Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
