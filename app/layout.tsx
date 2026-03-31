import type { Metadata } from 'next'
import { DM_Sans, Libre_Baskerville } from 'next/font/google'
import './globals.css'
import { Cursor } from '@/components/Cursor'
import { ScrollRail } from '@/components/ScrollRail'

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kobe Thou',
  description: 'Strategy without execution is just a document.',
  openGraph: {
    title: 'Kobe Thou',
    description: 'Strategy without execution is just a document.',
    url: 'https://yoursite.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-bg font-sans text-[15px] leading-relaxed text-text font-normal antialiased">
        <ScrollRail />
        <Cursor />
        {children}
      </body>
    </html>
  )
}
