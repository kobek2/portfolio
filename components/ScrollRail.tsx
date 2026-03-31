'use client'

import { useEffect, useState } from 'react'

export function ScrollRail() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const p = scrollable <= 0 ? 1 : window.scrollY / scrollable
      setPct(Math.min(1, Math.max(0, p)))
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
    <div
      className="pointer-events-none fixed left-0 top-0 z-[9997] w-[2px]"
      style={{
        height: `${pct * 100}%`,
        background: 'linear-gradient(to bottom, transparent, var(--gold-dim))',
        opacity: 0.4,
        transition: 'height 0.1s linear',
      }}
      aria-hidden
    />
  )
}
