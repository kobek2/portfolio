export const IDENTITY = {
  name: 'Kobe Thou',
  cycling: [
    'The work gets done.',
    'Momentum by design.',
    'Outcomes, not just intent.',
    'Execution over noise.',
  ],
  sub: 'Strategy without execution is just a document.',
}

export interface Initiative {
  id: string
  name: string
  descriptor: string
  year: string
  /** Deep-dive write-up */
  href?: string
  caseStudy?: string
  /** Home row uses “Case study →” only when true */
  isCaseStudy?: boolean
}

export const INITIATIVES: Initiative[] = [
  {
    id: 'pmc',
    name: 'UW–Madison Product Management Club | Founder & President',
    descriptor:
      'Revived a dormant charter and ran it like a 0→1 product: new positioning and retention model, CODAWorx as a real partner, an application cohort, and a flagship case competition with stakes people cared about.',
    year: '2025 — Present',
    href: '/initiatives/pmc',
    isCaseStudy: true,
  },
  {
    id: 'lcsa',
    name: 'Lao & Cambodian Student Association | External President',
    descriptor:
      'End-to-end event strategy for LCSA — speaker coordination, grant documentation, honorarium logistics, venue operations.',
    year: '2025 - Present',
    href: '/initiatives/lcsa',
  },
  {
    id: 'clubhub',
    name: 'ClubHub | Founder',
    descriptor:
      'Firebase-backed web app exploring whether the coordination overhead I saw in club leadership is a widespread problem or a local one — early interviews and prototypes.',
    year: 'TBA',
  },
]

export type ContactRow = {
  label: string
  value: string
  href: string
  newTab?: boolean
}

export const CONTACT: ContactRow[] = [
  {
    label: 'Email',
    value: 'kobethou06@gmail.com',
    href: 'mailto:kobethou06@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/kobethou',
    href: 'https://www.linkedin.com/in/kobethou/',
    newTab: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/kobek2',
    href: 'https://github.com/kobek2',
    newTab: true,
  },
  {
    label: 'Resume',
    value: 'Kobe Thou — Resume (PDF)',
    href: '/Kobe-Thou-Resume.pdf',
    newTab: true,
  },
]
