import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Layers, Sparkles } from 'lucide-react'
import { OWNER_PROFILE } from '../data/portfolioData'
import {
  GitHubMark,
  GlareTiltCard,
  KineticLine,
  MagneticButton,
  SILK_EASE,
  SpotlightCard,
} from './MotionPrimitives'

export default function HeroSection() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.96])

  return (
    <section
      id="overview"
      ref={heroRef}
      className="relative mx-auto max-w-7xl px-5 pt-10 pb-20 sm:px-8 md:pt-16 md:pb-24 lg:px-12"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Kinetic Typography & Interactive Bento Metrics */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: SILK_EASE }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-[var(--border-gold)] bg-[var(--bg-surface)] px-4 py-1.5 shadow-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-gold)] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-gold)]" />
            </span>
            <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-[var(--text-secondary)]">
              Web Developer · Co-Owner of Canvas &amp; Code
            </span>
          </motion.div>

          <h1 className="font-serif text-[3.15rem] font-normal leading-[0.98] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[4.35rem] lg:text-[5.15rem]">
            <KineticLine delay={0.2}>Crafting</KineticLine>
            <KineticLine delay={0.3}>
              <em className="font-editorial italic font-semibold text-gold-shimmer">
                Enduring
              </em>{' '}
              Web
            </KineticLine>
            <KineticLine delay={0.4}>Flagships.</KineticLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5, ease: SILK_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
          >
            I’m <span className="font-semibold text-[var(--text-primary)]">{OWNER_PROFILE.name}</span> — building refined, animated web experiences and co-owning{' '}
            <a
              href={OWNER_PROFILE.contact.studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--accent-bordeaux)] underline decoration-[var(--accent-gold)] underline-offset-4 transition-colors hover:text-[var(--accent-gold)] dark:text-[var(--accent-gold)]"
            >
              Canvas &amp; Code
            </a>
            , where custom websites, posters, and banners are crafted in an affordable range.
          </motion.p>

          {/* Magnetic Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58, ease: SILK_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href="#works" variant="primary">
              <Sparkles size={14} />
              <span>Explore Live Works</span>
            </MagneticButton>

            <MagneticButton href="#canvas-and-code" variant="secondary">
              <Layers size={14} />
              <span>Canvas &amp; Code</span>
            </MagneticButton>
          </motion.div>

          {/* Interactive Cursor-Tracked Bento Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.68, ease: SILK_EASE }}
            className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3"
          >
            <SpotlightCard className="p-4">
              <p className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[var(--accent-gold)]">
                01 · Craft
              </p>
              <p className="mt-1.5 font-serif text-lg font-medium text-[var(--text-primary)]">
                Web Developer
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">React &amp; Tailwind UI</p>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <p className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[var(--accent-gold)]">
                02 · Venture
              </p>
              <p className="mt-1.5 font-serif text-lg font-medium text-[var(--text-primary)]">
                Canvas &amp; Code
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">Web · Posters · Banners</p>
            </SpotlightCard>

            <a
              href={OWNER_PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <SpotlightCard className="h-full p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[var(--accent-gold)]">
                    03 · Code
                  </span>
                  <ArrowUpRight size={13} className="text-[var(--accent-gold)]" />
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 font-serif text-lg font-medium text-[var(--text-primary)]">
                  <GitHubMark size={15} />
                  <span>@singhaankush</span>
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">GitHub Repositories</p>
              </SpotlightCard>
            </a>
          </motion.div>
        </div>

        {/* Right: 3D Specular Glare Portrait Pedestal (First Attached Pic) */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, scale: 0.92, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.25, ease: SILK_EASE }}
          className="lg:col-span-5"
        >
          <GlareTiltCard className="mx-auto max-w-md rounded-[30px] border border-[var(--border-gold)] bg-gradient-to-b from-[#2A1117] via-[#170A0D] to-[#0B0607] p-5 pb-0 shadow-[var(--shadow-luxury)] lg:max-w-none">
            {/* Orbiting Gold Hairline Halo Behind Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="animate-orbit h-full w-full rounded-full border border-dashed border-[#DCB873]/28" />
            </div>

            {/* Warm Amber-Gold Ambient Backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(220, 184, 115, 0.24), transparent 64%)',
              }}
            />

            {/* First Uploaded Photo */}
            <motion.img
              src={OWNER_PROFILE.portraitUrl}
              alt="Ankush Singha — Web Developer & Co-Owner of Canvas & Code"
              whileHover={{ scale: 1.035 }}
              transition={{ duration: 0.65, ease: SILK_EASE }}
              className="relative z-10 mx-auto max-h-[410px] w-full object-contain pt-2 drop-shadow-[0_26px_36px_rgba(0,0,0,0.65)]"
            />

            {/* Floating Velvet Identity Plaque */}
            <div className="relative z-20 -mx-5 mt-2 flex items-center justify-between border-t border-[#DCB873]/25 bg-black/45 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-serif text-xl font-medium text-[#FAF5EC]">
                  {OWNER_PROFILE.name}
                </p>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#DCB873]">
                  Co-Owner · Canvas &amp; Code
                </p>
              </div>
              <a
                href="#contact"
                aria-label="Contact Ankush"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCB873]/50 bg-[#DCB873]/10 text-[#FAF5EC] transition-all hover:bg-[#DCB873] hover:text-[#0B0807]"
              >
                <ArrowUpRight size={15} />
              </a>
            </div>
          </GlareTiltCard>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="mt-14 flex items-center justify-center"
      >
        <a
          href="#canvas-and-code"
          className="group inline-flex flex-col items-center gap-2 text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold)]"
        >
          <span className="font-mono text-[9.5px] tracking-[0.26em] uppercase">
            Scroll to Explore
          </span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
          >
            <ArrowDown size={15} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  )
}
