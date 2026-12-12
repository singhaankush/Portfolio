import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CanvasCodeSection from './components/CanvasCodeSection'
import ProjectsSection from './components/ProjectsSection'
import CraftSection from './components/CraftSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import LightboxModal from './components/LightboxModal'
import { AmbientGoldCursor, SILK_EASE } from './components/MotionPrimitives'

function PortfolioShell() {
  const [inspectItem, setInspectItem] = useState(null)
  const [showCurtain, setShowCurtain] = useState(true)
  const { theme } = useTheme()
  const firstRender = useRef(true)
  const [themeWaveKey, setThemeWaveKey] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setShowCurtain(false), 780)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    setThemeWaveKey((k) => k + 1)
  }, [theme])

  return (
    <div className="atelier-canvas relative min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Subtle Tactile Film/Linen Grain Overlay */}
      <div className="grain-overlay pointer-events-none fixed inset-0 z-30" aria-hidden="true" />

      {/* Smooth Desktop Gold Ambient Cursor */}
      <AmbientGoldCursor />

      {/* Opening Monogram Curtain Reveal */}
      <AnimatePresence>
        {showCurtain && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.75, ease: SILK_EASE }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#180D10] text-[#FAF5EC]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: SILK_EASE }}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DCB873]/70 font-serif text-2xl italic font-semibold text-[#F0D092]">
                AS
              </div>
              <span className="font-mono text-[10px] tracking-[0.34em] uppercase text-[#DCB873]">
                Ankush Singha · Canvas &amp; Code
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Theme Switch Gold Wave */}
      <AnimatePresence>
        {themeWaveKey > 0 && (
          <motion.div
            key={themeWaveKey}
            initial={{ opacity: 0.35, scale: 0.85 }}
            animate={{ opacity: 0, scale: 1.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: SILK_EASE }}
            className="pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle_at_top_right,var(--accent-gold-soft),transparent_65%)]"
          />
        )}
      </AnimatePresence>

      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <CanvasCodeSection onInspectImage={setInspectItem} />
        <ProjectsSection onInspectImage={setInspectItem} />
        <CraftSection />
        <ContactSection />
      </main>
      <Footer />
      <LightboxModal item={inspectItem} onClose={() => setInspectItem(null)} />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <PortfolioShell />
      </MotionConfig>
    </ThemeProvider>
  )
}
