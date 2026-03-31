import type { ReactNode } from 'react'

export function ContentWrap({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-[1] mx-auto w-full min-w-0 max-w-content px-[var(--gutter)]">
      {children}
    </div>
  )
}
