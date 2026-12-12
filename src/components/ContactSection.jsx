import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { OWNER_PROFILE } from '../data/portfolioData'
import {
  AtelierHeading,
  GitHubMark,
  MagneticButton,
  Reveal,
  SpotlightCard,
} from './MotionPrimitives'

function ContactRow({ icon: Icon, label, value, href, copyValue, external = false }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <SpotlightCard className="p-4 sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className="group/link flex min-w-0 flex-1 items-center gap-4"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-gold)] bg-[var(--bg-elevated)] text-[var(--accent-bordeaux)] transition-colors group-hover/link:bg-[var(--accent-bordeaux)] group-hover/link:text-[#FAF5EC] dark:text-[var(--accent-gold)] dark:group-hover/link:bg-[var(--accent-gold)] dark:group-hover/link:text-[#0B0807]">
            <Icon size={17} />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
              {label}
            </p>
            <p className="mt-0.5 truncate font-serif text-xl font-medium text-[var(--text-primary)] transition-colors group-hover/link:text-[var(--accent-gold)]">
              {value}
            </p>
          </div>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${label}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'check' : 'copy'}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1"
              >
                {copied ? <Check size={12} className="text-[var(--accent-gold)]" /> : <Copy size={12} />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
              </motion.span>
            </AnimatePresence>
          </button>
          {external && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${label}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
            >
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  )
}

export default function ContactSection() {
  const [name, setName] = useState('')
  const [service, setService] = useState('Website Development')
  const [message, setMessage] = useState('')

  const handleComposeMail = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${service}${name ? ` — from ${name}` : ''}`
    )
    const body = encodeURIComponent(
      `Hello Ankush,\n\nName: ${name || 'Not specified'}\nService Needed: ${service}\n\nProject Brief:\n${
        message || 'I would love to discuss a project with you / Canvas & Code.'
      }\n`
    )
    window.location.href = `mailto:${OWNER_PROFILE.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      <AtelierHeading
        index="04"
        label="Private Concierge"
        title="Initiate a"
        accent="Commission"
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Direct Contact Cards */}
        <Reveal className="space-y-4 lg:col-span-6">
          <p className="mb-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Available for custom React websites and affordable websites, posters, and banners via Canvas &amp; Code. Reach out directly through phone, email, or GitHub.
          </p>

          <ContactRow
            icon={Phone}
            label="Direct Telephone"
            value={OWNER_PROFILE.contact.phone}
            href={`tel:${OWNER_PROFILE.contact.phone}`}
            copyValue={OWNER_PROFILE.contact.phone}
          />
          <ContactRow
            icon={Mail}
            label="Electronic Mail"
            value={OWNER_PROFILE.contact.email}
            href={`mailto:${OWNER_PROFILE.contact.email}`}
            copyValue={OWNER_PROFILE.contact.email}
          />
          <ContactRow
            icon={GitHubMark}
            label="GitHub Archive"
            value="github.com/singhaankush"
            href={OWNER_PROFILE.contact.github}
            copyValue={OWNER_PROFILE.contact.github}
            external
          />
        </Reveal>

        {/* Right Mailto Draft Panel */}
        <Reveal delay={0.12} className="lg:col-span-6">
          <form
            onSubmit={handleComposeMail}
            className="rounded-[28px] border border-[var(--border-gold)] bg-[var(--bg-surface)] p-7 shadow-[var(--shadow-luxury)] sm:p-9"
          >
            <div className="mb-6 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)]">
                  Inquiry Brief
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--text-primary)]">
                  Send a Message
                </h3>
              </div>
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
                Mailto Draft
              </span>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="client-name"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-secondary)]"
                >
                  Your Name
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name or company"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="service-type"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-secondary)]"
                >
                  Service Required
                </label>
                <select
                  id="service-type"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors"
                >
                  <option value="Website Development">Custom Website Development</option>
                  <option value="Canvas & Code — Affordable Website">
                    Canvas &amp; Code — Budget-Friendly Website
                  </option>
                  <option value="Canvas & Code — Poster Design">
                    Canvas &amp; Code — Poster Design
                  </option>
                  <option value="Canvas & Code — Banner Design">
                    Canvas &amp; Code — Banner Design
                  </option>
                  <option value="Collaboration / Role">Development Collaboration</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-message"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-secondary)]"
                >
                  Project Overview &amp; Budget
                </label>
                <textarea
                  id="brief-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, timeline, and budget range..."
                  className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors"
                />
              </div>

              <div className="pt-2">
                <MagneticButton
                  variant="primary"
                  className="w-full"
                  onClick={handleComposeMail}
                >
                  <Send size={14} />
                  <span>Open Email Draft</span>
                </MagneticButton>
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
