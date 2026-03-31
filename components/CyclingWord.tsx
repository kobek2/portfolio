'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function CyclingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const id = window.setInterval(() => {
      setVisible(false)
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % words.length)
        setVisible(true)
      }, 480)
    }, 3400)
    return () => window.clearInterval(id)
  }, [words.length])

  return (
    <span className="inline-block min-h-[1.2em] text-gold">
      <motion.span
        key={index}
        className="block"
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        {words[index]}
      </motion.span>
    </span>
  )
}
