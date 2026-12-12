import { useEffect, useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'

export const SILK_EASE = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 26, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, delay, ease: SILK_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function KineticLine({ children, delay = 0, className = '' }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '115%', opacity: 0, rotateX: 18 }}
        animate={{ y: '0%', opacity: 1, rotateX: 0 }}
        transition={{ duration: 0.95, delay, ease: SILK_EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Cursor-tracked Gold Spotlight Card — illuminates border & surface near pointer
 */
export function SpotlightCard({ children, className = '', onClick }) {
  const ref = useRef(null)
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const handleMouseLeave = () => {
    mouseX.set(-300)
    mouseY.set(-300)
  }

  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(220, 184, 115, 0.18), transparent 72%)`

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: SILK_EASE }}
      className={`group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-300 hover:border-[var(--border-gold)] ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

/**
 * 3D Perspective Tilt + Specular Glass Glare Effect
 */
export function GlareTiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const smoothX = useSpring(px, { stiffness: 160, damping: 24 })
  const smoothY = useSpring(py, { stiffness: 160, damping: 24 })

  const rotateX = useTransform(smoothY, [0, 1], [6, -6])
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6])
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%'])
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%'])
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(240, 208, 146, 0.24), transparent 58%)`

  const handleMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  const handleLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ background: glareBackground }}
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] opacity-0 transition-opacity duration-300 hover:opacity-100"
      />
    </motion.div>
  )
}

/**
 * Magnetic Pull Luxury Button with Gold Glint Sweep
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  external = false,
  className = '',
}) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 250, damping: 20 })
  const sy = useSpring(my, { stiffness: 250, damping: 20 })

  const handleMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.16)
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.16)
  }

  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const variantStyles =
    variant === 'primary'
      ? 'bg-[var(--accent-bordeaux)] text-[#FAF5EC] border border-[var(--accent-bordeaux)] shadow-[0_12px_28px_-10px_rgba(91,29,40,0.55)] dark:bg-[var(--accent-gold)] dark:text-[#0B0807] dark:border-[var(--accent-gold)] dark:shadow-[0_12px_28px_-10px_rgba(220,184,115,0.45)]'
      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-gold)]'

  const content = (
    <>
      <span
        aria-hidden="true"
        className="glint-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  )

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ x: sx, y: sy }}
        whileTap={{ scale: 0.97 }}
        className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${variantStyles} ${className}`}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-300 cursor-pointer ${variantStyles} ${className}`}
    >
      {content}
    </motion.button>
  )
}

export function AtelierHeading({ index, label, title, accent, align = 'left' }) {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : ''}`}>
      <Reveal y={14}>
        <div
          className={`inline-flex items-center gap-3 rounded-full border border-[var(--border-gold)] bg-[var(--bg-surface)] px-4 py-1.5 shadow-sm ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          <span className="font-mono text-[10.5px] font-medium tracking-[0.22em] text-[var(--accent-gold)]">
            {index}
          </span>
          <span className="h-3 w-[1px] bg-[var(--border-gold)]" />
          <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-[var(--text-secondary)]">
            {label}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.08} y={22}>
        <h2 className="mt-5 font-serif text-4xl font-normal leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem]">
          {title}{' '}
          {accent && (
            <em className="font-editorial italic font-semibold text-gold-shimmer">{accent}</em>
          )}
        </h2>
      </Reveal>
    </div>
  )
}

export function AmbientGoldCursor() {
  const x = useMotionValue(-350)
  const y = useMotionValue(-350)
  const sx = useSpring(x, { stiffness: 90, damping: 24 })
  const sy = useSpring(y, { stiffness: 90, damping: 24 })

  useEffect(() => {
    const onMove = (e) => {
      x.set(e.clientX - 240)
      y.set(e.clientY - 240)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [x, y])

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-0 hidden h-[480px] w-[480px] rounded-full opacity-45 blur-3xl lg:block bg-[radial-gradient(circle,var(--accent-gold-soft)_0%,transparent_68%)]"
    />
  )
}

export function GitHubMark({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}
