import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Expand, Globe, LayoutGrid, MonitorPlay } from 'lucide-react'
import { PORTFOLIO_PROJECTS } from '../data/portfolioData'
import {
  AtelierHeading,
  GlareTiltCard,
  MagneticButton,
  Reveal,
  SILK_EASE,
  SpotlightCard,
} from './MotionPrimitives'

function PreviewScreen({ project, onInspectImage }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      onClick={() =>
        !imgError &&
        onInspectImage({
          src: project.screenshot,
          title: `${project.title} — First Page Preview`,
          subtitle: `${project.domain} · ${project.role}`,
          url: project.url,
        })
      }
      className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-gold)] bg-[#110B0D]"
    >
      {!imgError ? (
        <motion.img
          src={project.screenshot}
          alt={`First page screenshot of ${project.title} (${project.url})`}
          onError={() => setImgError(true)}
          whileHover={{ scale: 1.035 }}
          transition={{ duration: 0.75, ease: SILK_EASE }}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B1218] via-[#170A0E] to-[#0B0708] p-8 text-center text-[#F6F0E5]">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#DCB873]/50 bg-[#DCB873]/10">
            <Globe size={20} className="text-[#DCB873]" />
          </div>
          <p className="font-serif text-2xl">{project.title}</p>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-[#C7BBB0]">
            {project.domain}
          </p>
        </div>
      )}

      {/* Domain Pill */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] tracking-wider text-[#FAF5EC] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#DCB873]" />
        <span>{project.domain}</span>
      </div>

      {!imgError && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onInspectImage({
              src: project.screenshot,
              title: `${project.title} — First Page Preview`,
              subtitle: `${project.domain} · ${project.role}`,
              url: project.url,
            })
          }}
          aria-label={`Inspect ${project.title} screenshot`}
          className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#DCB873]/45 bg-black/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#FAF5EC] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 cursor-pointer"
        >
          <Expand size={11} />
          <span>Expand</span>
        </button>
      )}
    </div>
  )
}

export default function ProjectsSection({ onInspectImage }) {
  const [viewMode, setViewMode] = useState('cinema')
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = PORTFOLIO_PROJECTS[activeIndex]

  return (
    <section
      id="works"
      className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <AtelierHeading
          index="02"
          label="Live Portfolio Index"
          title="Deployed"
          accent="Works"
        />

        {/* Cinema Stage vs Grid Switcher */}
        <Reveal className="mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-gold)] bg-[var(--bg-surface)] p-1 shadow-sm">
            {[
              { id: 'cinema', label: 'Cinema Stage', Icon: MonitorPlay },
              { id: 'grid', label: 'All Works', Icon: LayoutGrid },
            ].map(({ id, label, Icon }) => {
              const active = viewMode === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'text-[#FAF5EC] dark:text-[#0B0807]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="worksModeToggle"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[var(--accent-bordeaux)] dark:bg-[var(--accent-gold)]"
                    />
                  )}
                  <Icon size={12} className="relative z-10" />
                  <span className="relative z-10">{label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'cinema' ? (
          <motion.div
            key="cinema-stage"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: SILK_EASE }}
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left Interactive Project Index Selector */}
            <div className="space-y-3 lg:col-span-5">
              {PORTFOLIO_PROJECTS.map((project, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'border-[var(--border-gold)] bg-[var(--bg-elevated)] shadow-[var(--shadow-ambient)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--border-gold)]/50'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeProjectRail"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        className="absolute top-3 bottom-3 left-0 w-[3.5px] rounded-r-full bg-[var(--accent-bordeaux)] dark:bg-[var(--accent-gold)]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10.5px] tracking-[0.22em] text-[var(--accent-gold)]">
                        NO. {project.index}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-[var(--text-muted)]">
                        {project.accent}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10.5px] text-[var(--text-secondary)]">
                      {project.domain}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Right 3D Animated Cinema Preview Stage */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 16, scale: 0.98, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, scale: 0.98, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease: SILK_EASE }}
                >
                  <GlareTiltCard className="rounded-[28px] border border-[var(--border-gold)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-luxury)] sm:p-7">
                    <PreviewScreen project={activeProject} onInspectImage={onInspectImage} />

                    <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                      <div className="max-w-lg">
                        <p className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--accent-gold)]">
                          {activeProject.role}
                        </p>
                        <h4 className="mt-1.5 font-serif text-3xl font-medium text-[var(--text-primary)]">
                          {activeProject.title}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {activeProject.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {activeProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <MagneticButton
                        href={activeProject.url}
                        external
                        variant="primary"
                        className="shrink-0"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight size={14} />
                      </MagneticButton>
                    </div>
                  </GlareTiltCard>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="grid-stage"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: SILK_EASE }}
            className="grid grid-cols-1 gap-7 md:grid-cols-3"
          >
            {PORTFOLIO_PROJECTS.map((project) => (
              <SpotlightCard key={project.id} className="flex h-full flex-col p-5">
                <PreviewScreen project={project} onInspectImage={onInspectImage} />
                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent-gold)]">
                        NO. {project.index}
                      </span>
                      <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                        {project.accent}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-bordeaux)] hover:text-[var(--accent-gold)] dark:text-[var(--accent-gold)]"
                    >
                      <span>Open Website</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
