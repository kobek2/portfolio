# Personal Website — Cursor Build Prompt (v2)

## Overview

Build a personal website for Ko Douangmala using **Next.js 14 (App Router)**, **Tailwind CSS**, and **Framer Motion**. Single-page site with a warm off-white background, antique gold accents, and high-contrast serif typography. The feel is editorial, calm, and strategic.

A working HTML reference is at `/reference/chief-of-staff-v4.html`. Use it as the visual and behavioral source of truth.

---

## Stack

- **Next.js 14** with App Router (`/app` directory)
- **Tailwind CSS** (extended with custom tokens below)
- **Framer Motion** for all animations and transitions
- **Google Fonts** — Libre Baskerville + DM Sans via `next/font/google`
- **Vercel** for hosting

---

## Project Structure

```
/app
  layout.tsx                        ← Root layout: fonts, cursor, scroll rail, metadata
  page.tsx                          ← Home page, imports all sections
  globals.css                       ← CSS variables + base resets
  initiatives/
    pmc/
      page.tsx                      ← PMC case study page

/components
  Landing.tsx                       ← Two-column hero grid
  Initiatives.tsx                   ← Initiative rows with hover reveals
  InitiativeRow.tsx                 ← Single row (handles clickable variant)
  Principles.tsx                    ← Principles with margin annotations
  PrincipleRow.tsx                  ← Single row
  Contact.tsx                       ← Contact rows + hidden footer line
  CyclingWord.tsx                   ← Animated word cycling (client)
  LiveCounter.tsx                   ← Seconds-on-page counter (client)
  Cursor.tsx                        ← Custom cursor dot + ring (client)
  ScrollRail.tsx                    ← Left-edge scroll progress bar (client)
  Rule.tsx                          ← Gold diamond divider

/lib
  content.ts                        ← All text content

/public
/reference
  chief-of-staff-v4.html            ← Visual reference (do not modify)
```

---

## Design Tokens

`tailwind.config.ts`:

```ts
theme: {
  extend: {
    colors: {
      bg:           '#F5F1EB',
      'bg-warm':    '#EEE9E0',
      text:         '#1A1612',
      'text-mid':   '#6B6258',
      'text-dim':   '#B0A89C',
      'text-ghost': '#D8D2C8',
      gold:         '#9A7D3A',
      'gold-dim':   '#C9B078',
      'gold-pale':  '#EDE3CE',
      border:       '#E0DAD0',
      'border-mid': '#CBC4B8',
    },
    fontFamily: {
      sans:  ['var(--font-sans)', 'sans-serif'],
      serif: ['var(--font-serif)', 'serif'],
    },
    maxWidth: {
      content: '1080px',
    },
  },
},
```

`globals.css`:

```css
:root {
  --bg:         #F5F1EB;
  --text:       #1A1612;
  --text-mid:   #6B6258;
  --text-dim:   #B0A89C;
  --text-ghost: #D8D2C8;
  --gold:       #9A7D3A;
  --gold-dim:   #C9B078;
  --gold-pale:  #EDE3CE;
  --border:     #E0DAD0;
  --ease-out:   cubic-bezier(0.16, 1, 0.3, 1);
}

* { box-sizing: border-box; margin: 0; padding: 0; cursor: none !important; }
body { background: var(--bg); color: var(--text); }
```

---

## Fonts

```ts
// layout.tsx
import { Libre_Baskerville, DM_Sans } from 'next/font/google'

const baskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  axes: ['opsz'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
})

// Apply both variables to <html>
```

---

## Content (`/lib/content.ts`)

```ts
export const IDENTITY = {
  name: 'Ko Douangmala',
  cycling: [
    'The work gets done.',
    'Momentum by design.',
    'Outcomes, not just intent.',
    'Execution over noise.',
  ],
  sub: 'Strategy without execution is just a document.',
  focus: [
    'LCSA New Year Celebration — Apr 2026',
    'ClubHub early validation',
  ],
}

export type Status = 'active' | 'iterating' | 'archived'

export interface Initiative {
  id: string
  name: string
  descriptor: string
  status: Status
  year: string
  tags: string[]
  caseStudy?: string // route path if clickable, e.g. '/initiatives/pmc'
}

export const INITIATIVES: Initiative[] = [
  {
    id: 'pmc',
    name: 'Product Management Club',
    descriptor: 'First-year president. Built the programming calendar from scratch, secured the CODAWorx partnership, and designed a case competition structure around real briefs.',
    status: 'active',
    year: '2025 —',
    tags: ['Leadership', 'Operations'],
    caseStudy: '/initiatives/pmc',
  },
  {
    id: 'codaworx',
    name: 'CODAWorx Case Competition',
    descriptor: 'A three-workshop series with a public art SaaS platform. Teams worked a live brief. An internship offer sat at the end. Real stakes produce better thinking.',
    status: 'iterating',
    year: '2025',
    tags: ['Partnership', 'Facilitation'],
  },
  {
    id: 'lcsa',
    name: 'Lao & Khmer New Year Celebration',
    descriptor: 'End-to-end event strategy for LCSA — speaker coordination, grant documentation, honorarium logistics, venue operations. April 11, Gordon Symphony Room.',
    status: 'active',
    year: 'Apr 2026',
    tags: ['Event Strategy', 'Community'],
  },
  {
    id: 'clubhub',
    name: 'ClubHub',
    descriptor: 'A Firebase-backed web application testing whether coordination overhead in club leadership is a widespread problem or a local one. Currently validating.',
    status: 'active',
    year: '2025 —',
    tags: ['Product', 'Discovery'],
  },
]

export const PRINCIPLES = [
  { n: '01', text: 'Clarity before motion.',        note: 'Define the target before spending energy on it.' },
  { n: '02', text: 'Execution is the argument.',    note: 'Follow-through is where credibility is built.' },
  { n: '03', text: 'Systems outlast individuals.',   note: 'Build so the next person can run it without you.' },
  { n: '04', text: 'The ask is rarely the need.',   note: 'Understand the goal behind the request first.' },
  { n: '05', text: 'Proximity to the work.',         note: 'Strategy divorced from reality becomes fiction.' },
]

export const CONTACT = [
  { label: 'Email',    value: 'your@email.com',        href: 'mailto:your@email.com' },
  { label: 'LinkedIn', value: '/in/yourhandle',         href: 'https://linkedin.com/in/yourhandle' },
  { label: 'GitHub',   value: 'github.com/yourhandle',  href: 'https://github.com/yourhandle' },
]
```

---

## Layout — Full Width

The site should use the **full browser width** with a centered content band. Do not constrain everything to a narrow column. Apply this wrapper wherever needed:

```tsx
// Reusable wrapper — use on every section
<div className="max-w-content mx-auto px-[clamp(28px,5vw,80px)]">
  {children}
</div>
```

The max-width is `1080px`. The horizontal padding scales with viewport using `clamp` so it breathes on large screens and stays comfortable on mobile.

---

## Landing — Two-Column Grid

The landing section uses a **two-column grid**, not a single centered column:

```tsx
<section className="grid grid-cols-[3fr_2fr] gap-[clamp(40px,6vw,100px)] items-end
                    pt-[clamp(80px,16vh,160px)] pb-[clamp(60px,10vh,120px)]">

  {/* LEFT: name + tagline + sub */}
  <div>
    <LiveCounter />
    <h1 className="font-serif text-[clamp(34px,5vw,58px)] tracking-[-0.01em] leading-[1.15]">
      {IDENTITY.name}
    </h1>
    <p className="font-serif italic text-[clamp(15px,1.8vw,19px)] text-text-mid">
      <CyclingWord words={IDENTITY.cycling} />
    </p>
    <p className="text-[13px] text-text-dim leading-[1.75] max-w-[360px]">
      {IDENTITY.sub}
    </p>
  </div>

  {/* RIGHT: currently + location */}
  <div className="border-l border-gold-dim pl-5">
    <div className="text-[9px] tracking-[0.2em] text-gold-dim uppercase mb-3">Currently</div>
    {IDENTITY.focus.map(f => (
      <div className="text-[12px] text-text-dim leading-[1.85]">{f}</div>
    ))}
    <div className="mt-9 text-[9px] tracking-[0.14em] text-text-ghost uppercase">UW–Madison · 2026</div>
  </div>

</section>
```

On mobile (`< 700px`): stack to single column with `md:grid-cols-[3fr_2fr]`.

---

## Component Specs

### `InitiativeRow.tsx`

Each row is `grid grid-cols-[1fr_auto] gap-8 py-6 border-t border-border` relative to the full content width.

**For the PMC row (caseStudy defined):**
- Render as a `<Link href={initiative.caseStudy}>` wrapper
- The name gets a subtle `→` that appears on hover: `after:content-['_→'] after:text-gold-dim after:opacity-0 hover:after:opacity-100 after:transition-opacity`
- Cursor turns gold on hover (handled by global cursor logic)

**Gold left thread:**
```tsx
// Absolute positioned, spans full row height
// scaleY(0) → scaleY(1) on hover via Framer Motion
<motion.div
  className="absolute left-0 top-0 bottom-0 w-px bg-gold opacity-50"
  style={{ originY: 0 }}
  initial={{ scaleY: 0 }}
  whileHover={{ scaleY: 1 }}  // on parent, not this element
  // Better: use parent onHoverStart/End with animate on this child
/>
```

**Descriptor (hidden, reveals on hover):**
- `max-h-0 opacity-0` → `max-h-[100px] opacity-100` via Framer Motion `AnimatePresence` or `animate`
- No button, no indicator. It just appears when you hover the row.

**Tags:** `opacity-0` → `opacity-100` on parent hover, with a slight delay.

### `PrincipleRow.tsx`

Grid: `grid-cols-[32px_1fr_minmax(0,240px)]` — number / text / annotation.

The annotation is the third column. It starts `opacity-0 translate-x-2` and animates to visible on hover. On mobile, hide the annotation column with `hidden md:block`.

### `CyclingWord.tsx` (client)
- `words: string[]` prop
- Every 3400ms: fade out → swap → fade in
- Framer Motion `animate={{ opacity }}` on a `motion.span`
- Gold color

### `LiveCounter.tsx` (client)
- `setInterval` every 1000ms
- Format: `"12s on page"` or `"1m 04s on page"`
- Tiny, tracking-wide, `text-text-ghost`

### `Cursor.tsx` (client)
- `cursor-dot`: 6×6px square, `bg-text`, snaps to mouse
- `cursor-ring`: 30×30px circle, gold border, lerps behind with factor 0.11
- On hover over `[data-interactive]` elements: dot turns gold and scales 1.5×, ring border deepens
- Add `data-interactive` attribute to: initiative rows, principle rows, contact links, back button, any `<a>`
- `cursor: none` on everything via globals.css
- Mount in `layout.tsx`

### `ScrollRail.tsx` (client)
- Fixed 2px left-edge bar, gold gradient, opacity 0.4
- Height grows 0% → 100% as user scrolls
- Mount in `layout.tsx`

### `Rule.tsx`
- `<div className="flex items-center my-20">`
- Two `<hr>` lines with a 4×4px rotated gold diamond pip between them

---

## PMC Case Study Page — `/app/initiatives/pmc/page.tsx`

This is a **real Next.js route**, not a modal or overlay. It should:

1. Use the same layout wrapper (max-width, padding, fonts, cursor)
2. Have a back button at the top: `← Back to overview` → links to `/`
3. Use the same warm background and typography system
4. Be a **writing canvas** — Ko will fill in the content

### Page structure:

```tsx
// Back button
<Link href="/" className="...">← Back to overview</Link>

// Header
<div className="eyebrow mb-4">Case Study</div>
<h1 className="font-serif italic text-[clamp(28px,4vw,46px)]">
  Product Management Club
</h1>
<p className="text-text-dim">Building a first-year club from nothing and making it mean something.</p>

// Metadata strip
<div className="flex gap-12 flex-wrap border-y border-border py-6 my-10">
  {meta.map(m => (
    <div>
      <div className="text-[9px] tracking-[0.2em] text-text-ghost uppercase mb-1">{m.label}</div>
      <div className="text-[13px] text-text-mid">{m.value}</div>
    </div>
  ))}
</div>

// Body — Ko fills this in (max-width 680px for comfortable reading)
<div className="max-w-[680px]">
  <h2>The situation</h2>
  <p>...</p>
  <h2>What the work actually looked like</h2>
  <p>...</p>
  ...
</div>
```

### Case study typography:

```css
h2 {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  color: var(--gold);
  text-transform: uppercase;
  margin-top: 48px;
  margin-bottom: 14px;
}

p {
  font-size: 15px;
  color: var(--text-mid);
  line-height: 1.9;
  font-weight: 300;
  margin-bottom: 18px;
}

ul li {
  font-size: 14px;
  color: var(--text-mid);
  line-height: 1.85;
  padding-left: 20px;
  position: relative;
  margin-bottom: 8px;
}
ul li::before { content: '—'; position: absolute; left: 0; color: var(--gold-dim); }
```

### Page transition:

Wrap the case study content in:
```tsx
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
>
```

---

## Entrance Animations

All sections use scroll-triggered reveals:

```tsx
<motion.div
  initial={{ opacity: 0, y: 10 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.07 }}
  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
>
```

Landing section elements animate on page load (not scroll), using `animate` instead of `whileInView`.

---

## SEO + Metadata

```ts
// app/layout.tsx
export const metadata = {
  title: 'Ko Douangmala',
  description: 'Strategy without execution is just a document.',
  openGraph: {
    title: 'Ko Douangmala',
    description: 'Strategy without execution is just a document.',
    url: 'https://yoursite.com',
  },
}

// app/initiatives/pmc/page.tsx
export const metadata = {
  title: 'PMC — Ko Douangmala',
  description: 'How I built the Product Management Club at UW–Madison from the first year.',
}
```

---

## Deployment

1. `git init && git push` to a new GitHub repo
2. [vercel.com](https://vercel.com) → New Project → Import → Deploy
3. Auto-detects Next.js, zero config needed
4. Set custom domain under Project → Settings → Domains
5. Every `git push` to `main` auto-deploys

---

## Quality Checklist

- [ ] Content fills the **full browser width** — no narrow column
- [ ] Landing is a two-column grid on desktop, single column on mobile
- [ ] PMC row has `→` hint on hover and links to `/initiatives/pmc`
- [ ] PMC case study page loads at `/initiatives/pmc` with back navigation
- [ ] Descriptor + tags reveal on initiative row hover — no buttons
- [ ] Margin annotation appears right of principle text on hover
- [ ] Cycling word fades smoothly between phrases
- [ ] Live counter increments and formats past 60s correctly
- [ ] Custom cursor: square dot snaps, ring lags, both turn gold on interactive elements
- [ ] Gold left thread draws down on initiative row hover
- [ ] Hidden footer line invisible until scroll > 97%
- [ ] Fonts: Fraunces italic for name/principles, Jost for everything else
- [ ] No layout shift on load (next/font handles this)
- [ ] Mobile: annotation hidden, layout stacks cleanly
- [ ] Vercel build passes with no TypeScript or lint errors
