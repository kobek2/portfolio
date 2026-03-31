'use client'

import { motion } from 'framer-motion'
import { CaseNav } from '@/components/case-study/CaseNav'
import { CaseTopProgress } from '@/components/case-study/CaseTopProgress'
import { PMCPageContent } from '@/components/case-study/PMCPageContent'

const ease = [0.16, 1, 0.3, 1] as const

export function PMCPageClient() {
  return (
    <>
      <CaseTopProgress />
      <CaseNav />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <PMCPageContent />
      </motion.div>
    </>
  )
}
