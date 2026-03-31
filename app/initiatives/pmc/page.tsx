import type { Metadata } from 'next'
import { PMCPageClient } from './pmc-page-client'

export const metadata: Metadata = {
  title: 'PMC — Kobe Thou',
  description:
    'From a blank org charter to 35+ engaged members: curriculum, CODAWorx partnership, and a flagship case competition at UW–Madison.',
  openGraph: {
    title: 'PMC — Kobe Thou',
    description:
      'From a blank org charter to 35+ engaged members: curriculum, CODAWorx partnership, and a flagship case competition at UW–Madison.',
  },
}

export default function PMCPage() {
  return <PMCPageClient />
}
