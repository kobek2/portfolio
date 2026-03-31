'use client'

import { motion } from 'framer-motion'
import { CaseTopProgress } from '@/components/case-study/CaseTopProgress'
import { LCSANav } from './LCSANav'
import { LCSAPageContent } from './LCSAPageContent'

const ease = [0.16, 1, 0.3, 1] as const

export function LCSAPageClient() {
  return (
    <>
      <CaseTopProgress />
      <LCSANav />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <LCSAPageContent />
      </motion.div>
    </>
  )
}
