'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CONTACT } from '@/lib/content'

const ease = [0.16, 1, 0.3, 1] as const

function scrollPercent(): number {
  const doc = document.documentElement
  const h = doc.scrollHeight - window.innerHeight
  if (h <= 0) return 100
  return (window.scrollY / h) * 100
}

export function Contact() {
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setFooterVisible(scrollPercent() > 97)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="pb-[14vh] pt-2">
      <motion.header
        className="mb-11"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.07 }}
        transition={{ duration: 1, ease }}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold">
          Contact
        </span>
      </motion.header>

      <div className="mb-14">
        {CONTACT.map((row, i) => (
          <motion.div
            key={row.label}
            className="flex flex-col gap-1.5 border-t border-border py-4 last:border-b min-[480px]:flex-row min-[480px]:items-baseline min-[480px]:gap-8"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.07 }}
            transition={{ duration: 0.8, ease, delay: i * 0.05 }}
          >
            <span className="min-w-[88px] shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-text-ghost">
              {row.label}
            </span>
            <a
              href={row.href}
              data-interactive
              {...(row.newTab
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="contact-link group relative inline-block text-[15px] font-normal text-text-mid transition-colors duration-[250ms] hover:text-text"
            >
              {row.value}
              <span
                className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-[width] duration-300 ease-out group-hover:w-full"
                style={{ transitionTimingFunction: 'var(--ease-out)' }}
                aria-hidden
              />
            </a>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-3.5">
        <span
          className="inline-block h-1 w-1 rotate-45 bg-gold-dim"
          aria-hidden
        />
        <span className="text-[10px] font-light tracking-[0.14em] text-text-ghost">
          KOBE THOU — 2026
        </span>
      </div>

      <p
        className={`mt-8 font-serif text-[15px] font-light italic leading-relaxed text-text-ghost transition-opacity duration-[1.4s] ease-out ${
          footerVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        If you read this far, you already understand how I work.
      </p>
    </section>
  )
}
