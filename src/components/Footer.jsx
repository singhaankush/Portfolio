import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { OWNER_PROFILE } from '../data/portfolioData'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[var(--border-gold)] bg-[var(--bg-panel)] text-[var(--text-on-panel)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8 lg:px-12">
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCB873]/50 bg-[#140A0D] font-serif text-base italic font-semibold text-[#F0D092]">
            AS
          </span>
          <div>
            <p className="font-serif text-lg font-medium text-[#FAF5EC]">
              {OWNER_PROFILE.name}
            </p>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CBBFB2]">
              Web Developer · Co-Owner, Canvas &amp; Code
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-[11px] tracking-[0.16em] uppercase text-[#DED4C8]">
          <a
            href={OWNER_PROFILE.contact.studioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F0D092]"
          >
            Canvas &amp; Code
          </a>
          <a
            href={OWNER_PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F0D092]"
          >
            GitHub
          </a>
          <a
            href={`mailto:${OWNER_PROFILE.contact.email}`}
            className="transition-colors hover:text-[#F0D092]"
          >
            Email
          </a>
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCB873]/50 text-[#FAF5EC] transition-colors hover:border-[#DCB873] hover:text-[#F0D092] cursor-pointer"
          >
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
