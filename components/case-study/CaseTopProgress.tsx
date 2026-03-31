'use client'

import { useEffect, useRef, useState } from 'react'

function scrollPercent(): number {
  const el = document.documentElement
  const h = el.scrollHeight - el.clientHeight
  if (h <= 0) return 100
  return (el.scrollTop / h) * 100
}

export function CaseTopProgress() {
  const [pct, setPct] = useState(0)
  const rafRef = useRef<number | undefined>(undefined)
  const pendingRef = useRef(false)

  useEffect(() => {
    const flush = () => {
      pendingRef.current = false
      rafRef.current = undefined
      setPct(scrollPercent())
    }

    const schedule = () => {
      if (pendingRef.current) return
      pendingRef.current = true
      rafRef.current = requestAnimationFrame(flush)
    }

    flush()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const scale = Math.min(100, Math.max(0, pct)) / 100

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[200] h-[3px] bg-border/70"
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
    >
      <div
        className="h-full w-full origin-left bg-gold will-change-transform shadow-[0_0_12px_rgba(154,125,58,0.35)]"
        style={{ transform: `scaleX(${scale})` }}
      />
    </div>
  )
}
