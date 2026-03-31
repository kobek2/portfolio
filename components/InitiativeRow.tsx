'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import type { Initiative } from '@/lib/content'

const ease = [0.16, 1, 0.3, 1] as const

export function InitiativeRow({ item, index }: { item: Initiative; index: number }) {
  const [hovered, setHovered] = useState(false)
  const linkHref = item.href ?? item.caseStudy
  const clickable = Boolean(linkHref)
  const isCaseStudy = item.isCaseStudy === true
  const ctaInline = !clickable ? null : isCaseStudy ? 'Case study →' : 'Details →'
  const ctaAside = !clickable ? null : isCaseStudy ? 'Case study' : 'Details'

  const shellClass =
    'initiative-row relative grid grid-cols-[1fr_auto] items-start gap-4 border-t border-border py-5 last:border-b min-[480px]:gap-8 min-[480px]:py-[26px]'

  const body = (
    <>
      <motion.div
        className="pointer-events-none absolute bottom-0 top-0 w-px origin-top bg-gold opacity-50"
        style={{ left: 'calc(-1 * var(--gutter))' }}
        initial={false}
        animate={{ scaleY: hovered ? 1 : 0 }}
        transition={{ duration: 0.5, ease }}
        aria-hidden
      />

      <div className="min-w-0">
        <h3 className="font-serif text-[clamp(19px,2.1vw,25px)] font-normal leading-[1.3] text-text transition-colors duration-300">
          <span className="inline">{item.name}</span>
          {ctaInline ? (
            <span className="ml-2 inline align-baseline text-[10px] font-sans font-medium uppercase tracking-[0.14em] text-gold sm:ml-3">
              {ctaInline}
            </span>
          ) : null}
        </h3>

        {/* Desktop: expand description on hover */}
        <motion.div
          className="hidden overflow-hidden md:block"
          initial={false}
          animate={{
            maxHeight: hovered ? 220 : 0,
            opacity: hovered ? 1 : 0,
            marginTop: hovered ? 11 : 0,
          }}
          transition={{
            maxHeight: { duration: 0.5, ease },
            opacity: { duration: 0.4, ease: 'easeOut' },
            marginTop: { duration: 0.4, ease: 'easeOut' },
          }}
        >
          <p className="max-w-[520px] text-[15px] font-normal leading-[1.75] text-text-mid">
            {item.descriptor}
          </p>
        </motion.div>
        <p className="mt-2 max-w-[520px] text-[14px] font-normal leading-[1.7] text-text-mid md:hidden">
          {item.descriptor}
        </p>
      </div>

      <div className="flex flex-col items-end gap-2 pt-0.5 text-right">
        <span className="text-[11px] font-normal tracking-[0.08em] text-text-ghost">{item.year}</span>
        {ctaAside ? (
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-gold-dim transition-colors duration-300 group-hover:text-gold sm:block">
            {ctaAside}
          </span>
        ) : null}
      </div>
    </>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.07 }}
      transition={{ duration: 0.9, ease, delay: index * 0.055 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      data-interactive
    >
      {clickable && linkHref ? (
        <Link
          href={linkHref}
          aria-label={`${isCaseStudy ? 'Open case study' : 'Open details'}: ${item.name}`}
          className={`${shellClass} group block cursor-pointer text-left no-underline outline-none transition-colors hover:bg-bg-warm/40`}
        >
          {body}
        </Link>
      ) : (
        <div className={shellClass}>{body}</div>
      )}
    </motion.div>
  )
}
