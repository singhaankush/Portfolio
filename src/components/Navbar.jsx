import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { SILK_EASE } from './MotionPrimitives'

const NAV_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'canvas-and-code', label: 'Canvas & Code', href: '#canvas-and-code' },
  { id: 'works', label: 'Works', href: '#works' },
  { id: 'philosophy', label: 'Ethos', href: '#philosophy' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [activeId, setActiveId] = useState('overview')
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 200
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id)
        if (el && el.offsetTop <= pos) {
          setActiveId(NAV_LINKS[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6 lg:px-8">
      {/* Top Gold Reading Progress Line */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-gradient-to-r from-[var(--accent-bordeaux)] via-[var(--accent-gold)] to-[var(--accent-gold-bright)]"
      />

      {/* Centered Floating Frosted-Glass Capsule */}
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[var(--border-gold)] bg-[var(--bg-surface)]/82 px-3.5 py-2 shadow-[var(--shadow-ambient)] backdrop-blur-2xl sm:px-5">
        {/* Monogram Crest */}
        <a
          href="#overview"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Ankush Singha Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-gold)] bg-[var(--bg-panel)] font-serif text-sm font-semibold italic text-[var(--accent-gold-bright)] shadow-sm transition-transform duration-300 group-hover:scale-105">
            AS
          </span>
          <div className="hidden sm:flex flex-col">
            <span className="font-serif text-base font-medium tracking-tight text-[var(--text-primary)] leading-none">
              Ankush Singha
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--accent-gold)] leading-none">
              Developer
            </span>
          </div>
        </a>

        {/* Sliding Pill Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-1.5 font-mono text-[10.5px] tracking-[0.16em] uppercase transition-colors duration-300 ${
                  isActive
                    ? 'text-[#FAF5EC] dark:text-[#0B0807]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="floatingNavCapsule"
                    transition={{ type: 'spring', stiffness: 390, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-bordeaux)] dark:bg-[var(--accent-gold)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Theme Switch + Inquire */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileTap={{ scale: 0.94 }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-all hover:shadow-md cursor-pointer"
          >
            <span className="relative flex h-5 w-9 items-center rounded-full bg-[var(--bg-page)] p-0.5 border border-[var(--border-subtle)]">
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                className={`flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent-bordeaux)] text-[#FAF5EC] dark:bg-[var(--accent-gold)] dark:text-[#0B0807] ${
                  theme === 'dark' ? 'ml-4' : 'ml-0'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -60, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.22 }}
                  >
                    {theme === 'dark' ? <Moon size={10} /> : <Sun size={10} />}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            </span>
            <span className="hidden md:inline font-mono text-[10px] tracking-[0.15em] uppercase text-[var(--text-secondary)]">
              {theme === 'dark' ? 'Espresso' : 'Cashmere'}
            </span>
          </motion.button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-bordeaux)] px-4 py-2 font-mono text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#FAF5EC] transition-all duration-300 hover:opacity-90 dark:bg-[var(--accent-gold)] dark:text-[#0B0807]"
          >
            <span>Commission</span>
            <ArrowUpRight size={12} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: SILK_EASE }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-[var(--border-gold)] bg-[var(--bg-surface)]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--border-subtle)]">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 font-serif text-xl text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-[var(--accent-gold)]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
