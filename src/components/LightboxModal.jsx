import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { SILK_EASE } from './MotionPrimitives'

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: SILK_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[var(--border-gold)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4">
              <div>
                <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{item.subtitle}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-gold)] px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-gold)] hover:text-[#0B0807]"
                  >
                    <span>Open Live</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="max-h-[78vh] overflow-auto bg-[#090708] p-3 sm:p-5">
              <img
                src={item.src}
                alt={item.title}
                className="mx-auto max-h-[72vh] w-auto rounded-xl object-contain shadow-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
