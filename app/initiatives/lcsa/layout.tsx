import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'LCSA — Kobe Thou',
  description:
    'External President, Lao & Cambodian Student Association — cross-cultural events, grants, and flagship New Year at UW–Madison.',
  openGraph: {
    title: 'LCSA — Kobe Thou',
    description:
      'External President, Lao & Cambodian Student Association — cross-cultural events, grants, and flagship New Year at UW–Madison.',
  },
}

export default function LCSALayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
