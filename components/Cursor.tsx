'use client'

import { useEffect, useRef } from 'react'

/** Ring follow strength — higher = tighter to the dot (less “trailing” lag). */
const LERP = 0.38

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const ringPos = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const raf = useRef<number | null>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const interactive = el?.closest('[data-interactive], a, button, [role="link"]')
      const scale = interactive ? 1.5 : 1
      const bg = interactive ? 'var(--gold)' : 'var(--text)'
      const ringBorder = interactive
        ? 'rgba(154, 125, 58, 0.65)'
        : 'rgba(154, 125, 58, 0.35)'
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(${scale})`
        dotRef.current.style.backgroundColor = bg
      }
      if (ringRef.current) {
        ringRef.current.style.borderColor = ringBorder
      }
    }

    const tick = () => {
      const ring = ringRef.current
      if (ring) {
        const rx = ringPos.current.x + (target.current.x - ringPos.current.x) * LERP
        const ry = ringPos.current.y + (target.current.y - ringPos.current.y) * LERP
        ringPos.current = { x: rx, y: ry }
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      }
      raf.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf.current != null) cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[10000] h-[6px] w-[6px] bg-text will-change-transform transition-[background-color] duration-200"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
        aria-hidden
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-[30px] w-[30px] rounded-full border will-change-transform"
        style={{
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
          borderWidth: 1,
          borderColor: 'rgba(154, 125, 58, 0.35)',
        }}
        aria-hidden
      />
    </>
  )
}
