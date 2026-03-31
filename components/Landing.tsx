'use client'

import { motion } from 'framer-motion'
import { IDENTITY } from '@/lib/content'
import { CyclingWord } from './CyclingWord'
import { LiveCounter } from './LiveCounter'

const ease = [0.16, 1, 0.3, 1] as const

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  }
}

export function Landing() {
  return (
    <section className="min-w-0 pt-[clamp(72px,14vh,160px)] pb-[clamp(48px,9vh,120px)]">
      <div className="min-w-0 max-w-[52rem]">
        <motion.div className="mb-[52px]" {...fadeUp(0)}>
          <LiveCounter />
        </motion.div>

        <motion.h1
          className="mb-[22px] font-serif text-[clamp(2rem,5.5vw,4rem)] font-normal not-italic leading-[1.15] tracking-[-0.01em] text-text text-balance"
          {...fadeUp(0.06)}
        >
          {IDENTITY.name}
        </motion.h1>

        <motion.p
          className="mb-3.5 font-serif text-[clamp(18px,2.2vw,24px)] font-normal italic leading-[1.5] text-text-mid"
          {...fadeUp(0.14)}
        >
          <CyclingWord words={IDENTITY.cycling} />
        </motion.p>

        <motion.p
          className="max-w-[400px] text-[15px] font-normal leading-[1.75] text-text-dim"
          {...fadeUp(0.23)}
        >
          {IDENTITY.sub}
        </motion.p>
      </div>
    </section>
  )
}
