'use client'

import { motion } from 'framer-motion'
import { INITIATIVES } from '@/lib/content'
import { InitiativeRow } from './InitiativeRow'

const ease = [0.16, 1, 0.3, 1] as const

export function Initiatives() {
  return (
    <section>
      <motion.header
        className="mb-11"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.07 }}
        transition={{ duration: 1, ease }}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold">
          Initiatives
        </span>
        <p className="mt-3 max-w-[40rem] text-[13px] font-normal leading-[1.75] text-text-mid">
          Work where I owned strategy and shipping.
        </p>
      </motion.header>

      <div>
        {INITIATIVES.map((item, index) => (
          <InitiativeRow key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}
