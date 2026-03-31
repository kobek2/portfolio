'use client'

import { useEffect, useState } from 'react'

function formatSeconds(total: number): string {
  if (total < 60) return `${total}s on page`
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}m ${String(s).padStart(2, '0')}s on page`
}

export function LiveCounter() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <p
      className="text-[11px] tracking-[0.14em] text-text-ghost tabular-nums"
      aria-live="polite"
    >
      {formatSeconds(seconds)}
    </p>
  )
}
