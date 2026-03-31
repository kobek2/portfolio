# Ko Douangmala — Personal Website
## Cursor Build Prompt (v3 — Final)

---

## Critical First Step

Before writing any code, open `/reference/chief-of-staff-v4.html` in a browser and read through it completely. This is the single source of truth for every visual, interaction, and layout decision. When in doubt about spacing, color, font size, or behavior — defer to the reference file.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14, App Router |
| Styling | Tailwind CSS + CSS variables |
| Animation | Framer Motion |
| Fonts | Libre Baskerville + DM Sans via `next/font/google` |
| Hosting | Vercel (zero-config) |

---

## Project Structure

```
/app
  layout.tsx                  ← fonts, metadata, Cursor, ScrollRail
  page.tsx                    ← home: Landing + Initiatives + Principles + Contact
  globals.css                 ← CSS variables, base resets, all custom CSS classes
  initiatives/
    pmc/
      page.tsx                ← full PMC case study page

/components
  /home
    Landing.tsx               ← two-column hero grid
    Initiatives.tsx           ← section wrapper
    InitiativeRow.tsx         ← individual row with hover reveal
    Principles.tsx            ← section wrapper
    PrincipleRow.tsx          ← individual row with margin annotation
    Contact.tsx               ← contact rows + hidden footer line
  /case-study
    CaseHero.tsx              ← hero with background PMC lettermark + vitals strip
    CaseSection.tsx           ← numbered section wrapper (01 / Title)
    SideCard.tsx              ← sidebar card with label + bullet list
    Callout.tsx               ← left-bordered callout block
    InsightCards.tsx          ← numbered insight card list
    DecisionTable.tsx         ← 3-column decision/tradeoff grid
    ArtifactBlock.tsx         ← monospace document excerpt
    Timeline.tsx              ← vertical timeline with gold dots
    ResultsStrip.tsx          ← 4-stat horizontal grid
    GoalsTable.tsx            ← results table with status badges
    ReflectionGrid.tsx        ← 2×2 learned/diff card grid
    CaseNav.tsx               ← sticky nav with section jump links
  /shared
    Rule.tsx                  ← gold diamond section divider
    CyclingWord.tsx           ← client: animated word cycling
    LiveCounter.tsx           ← client: seconds-on-page counter
    Cursor.tsx                ← client: custom cursor dot + ring
    ScrollRail.tsx            ← client: left-edge gold progress line

/lib
  content.ts                  ← all home page text content (typed)
  pmc-content.ts              ← all PMC case study content (typed)

/public
/reference
  chief-of-staff-v4.html      ← DO NOT MODIFY — visual source of truth
```

---

## Design Tokens

### `tailwind.config.ts`

```ts
theme: {
  extend: {
    colors: {
      bg:           '#F5F1EB',
      'bg-warm':    '#EEE9E0',
      text:         '#141210',
      'text-mid':   '#48403A',
      'text-dim':   '#7A7168',
      'text-ghost': '#B8B0A6',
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

### `globals.css` — CSS variables

```css
:root {
  --bg:          #F5F1EB;
  --bg-warm:     #EEE9E0;
  --text:        #141210;
  --text-mid:    #48403A;
  --text-dim:    #7A7168;
  --text-ghost:  #B8B0A6;
  --gold:        #9A7D3A;
  --gold-dim:    #C9B078;
  --gold-pale:   #EDE3CE;
  --border:      #E0DAD0;
  --border-mid:  #CBC4B8;
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --content-max: 1080px;
  --gutter:      clamp(28px, 5vw, 80px);
}

* { box-sizing: border-box; margin: 0; padding: 0; cursor: none !important; }
body { background: var(--bg); color: var(--text); font-family: var(--font-sans); font-weight: 400; }
```

---

## Fonts

```ts
// app/layout.tsx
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
// Apply both className + variable to <html>
```

**Font usage rules:**
- Hero name: `font-serif`, weight 400, normal, ~58px max
- Section titles in case study (`h2`): `font-serif`, weight 400, normal
- Cycling tagline: `font-serif`, italic, weight 400
- Case study hero headline: `font-serif`, weight 400, normal
- Case study callout text: `font-serif`, italic, weight 400
- Everything else (body, labels, eyebrows, nav, chips): `font-sans`

---

## Wrapper Convention

Every section uses this centered band — apply it consistently:

```tsx
<div className="max-w-content mx-auto px-[--gutter]">
  {children}
</div>
```

---

## HOME PAGE

### Landing — Two-Column Grid

```
[  Name + cycling tagline + sub  ] [ Currently + location ]
       (3fr)                              (2fr)
```

- Grid: `grid-cols-[3fr_2fr]`, gap scales with `clamp`
- Stacks to single column below 700px
- `LiveCounter` sits above the name (tiny, `text-ghost`, easy to miss)
- Cycling word fades between 4 phrases every 3.4s (see `CyclingWord`)
- "Currently" block has a left gold border

### InitiativeRow

- Grid: `grid-cols-[1fr_auto]`
- Left gold thread: 1px absolute line, `scaleY(0)→1` on hover (Framer Motion)
- Descriptor: hidden by default, reveals on hover (`max-h-0 → max-h-[100px]`, `opacity-0 → 1`) — **no button, no affordance**
- Tags: `opacity-0 → 1` alongside descriptor
- PMC row has `→` appended to name on hover; wraps in `<Link href="/initiatives/pmc">`
- Status chips: 3 variants — active (gold bg), iterating (green-tinted), archived (muted)

### PrincipleRow

- Grid: `grid-cols-[32px_1fr_minmax(0,240px)]`
- Annotation (3rd col): `opacity-0 translateX(8px) → opacity-1 translateX(0)` on hover
- Hide annotation below 640px

### Contact

- Label + link rows with gold underline animation on hover
- Hidden footer line: invisible until scroll hits 97% of page

---

## PMC CASE STUDY PAGE — `/app/initiatives/pmc/page.tsx`

This is the most complex page. Build it component by component, matching the reference file exactly.

### CaseNav (sticky)

- Frosted glass: `bg-bg/95 backdrop-blur-sm border-b border-border`
- Left: `← Ko's Portfolio` back link to `/`
- Right: jump links — Context / Problem / Approach / Results / Reflections
- Font: 10px, tracking-wide, uppercase, `text-text-dim` → `text-text` on hover

### Gold Progress Bar

- 2px fixed bar at very top of viewport
- Tracks scroll position within the page
- Color: `var(--gold)`

### CaseHero

- Large `PMC` background lettermark: `font-sans font-bold`, `text-bg-warm`, `clamp(120px,22vw,280px)`, absolutely positioned right
- Tag chips: 4 chips (0→1 / Community Building / Industry Partnerships / UW-Madison·2024–25) — gold, green, amber, neutral colorways
- Eyebrow text, h1, italic lede paragraph
- Vitals strip: 5 columns separated by 1px borders — Role / Timeline / Scope / Key Partnership / Members Reached

### CaseSection (reusable)

Each section follows this structure:

```tsx
<section id={sectionId} className="py-20 border-t border-border">
  {/* Heading row */}
  <div className="flex items-baseline gap-4 mb-11 pb-5 border-b border-border">
    <span className="text-[10px] tracking-[0.16em] text-text-ghost font-medium">{num}</span>
    <span className="text-[13px] text-border-mid">/</span>
    <h2 className="font-serif text-[clamp(22px,2.8vw,30px)] font-normal text-text tracking-[-0.01em]">{title}</h2>
  </div>
  {children}
</section>
```

### Two-column body layout (prose + sidebar)

Used inside sections 01, 02, 03:

```tsx
<div className="grid grid-cols-[1fr_280px] gap-12 items-start">
  <div>{/* prose */}</div>
  <div className="flex flex-col gap-3">{/* sidebar cards */}</div>
</div>
```

Collapses to single column below 780px.

### SideCard

```tsx
<div className="border border-border bg-bg-warm p-5">
  <div className="text-[8px] tracking-[0.22em] uppercase text-text-ghost mb-4 pb-3 border-b border-border font-medium">
    {label}
  </div>
  <ul className="flex flex-col gap-2">
    {items.map(item => (
      <li className="text-[12.5px] text-text-mid leading-[1.7] pl-4 relative
                     before:content-['·'] before:absolute before:left-0 before:text-gold-dim">
        {item}
      </li>
    ))}
  </ul>
</div>
```

### Callout

- Left border 2px gold, `bg-gold-pale`, padding 20px 24px
- Label: 8px uppercase gold tracking-wide
- Text: `font-serif italic text-[16px] text-text leading-[1.7]`
- Variant `.neutral`: `bg-bg-warm`, `border-border-mid`, muted label

### InsightCards (section 02)

Numbered cards, `grid-cols-[40px_1fr]`:
- Number: `font-serif text-[30px] text-text-ghost`
- Title: `text-[13px] font-medium text-text`
- Body: `text-[13px] text-text-mid leading-[1.75]`
- Hover: `border-border → border-border-mid`

### 3-Column Gap Grid (section 02)

```tsx
<div className="grid grid-cols-3 gap-[2px] bg-border mt-9">
  {gaps.map(g => (
    <div className="bg-bg-warm p-6">
      <div className="text-[18px] mb-4">{g.icon}</div>
      <div className="font-sans font-medium text-[13px] text-text mb-2">{g.title}</div>
      <p className="text-[12px] text-text-dim leading-[1.7]">{g.body}</p>
    </div>
  ))}
</div>
```

### ArtifactBlock (section 03)

```tsx
<div className="border border-border mt-7 max-w-[640px]">
  <div className="flex justify-between items-center px-4 py-2 bg-bg-warm border-b border-border">
    <span className="text-[10px] text-text-mid tracking-[0.06em]">{name}</span>
    <span className="text-[10px] text-text-ghost">{date}</span>
  </div>
  <pre className="p-5 text-[12.5px] text-text-mid leading-[1.85] whitespace-pre-wrap
                  font-mono bg-white">{content}</pre>
</div>
```

### DecisionTable (section 03)

3-column grid: Decision Area (2fr) / What I Chose (1fr) / What I Rejected (1fr). Separated by 2px gap on `bg-border`. Header row uses `bg-bg-warm`. Each cell `bg-[#FAFAF7]`.

Badges:
- Chosen: `bg-gold-pale text-gold border border-gold-dim text-[8px] tracking-[0.14em] uppercase px-2 py-1`
- Rejected: `bg-bg-warm text-text-ghost border border-border`

### Timeline (section 03)

Vertical timeline, `max-w-[640px]`. Left line: 1px `bg-border` absolute at `left-[14px]`. Each item padded `pl-[46px]`. Gold filled dot (13px circle) for completed items.

### ResultsStrip (section 04)

4-column grid separated by 2px gaps on `bg-border`. Each tile `bg-bg-warm text-center p-7`. Stat number: `font-serif text-[44px] text-gold`. Alt numbers: `text-text-mid`. Label: 9px uppercase tracking-wide `text-text-dim`.

### GoalsTable (section 04)

Standard HTML table. `thead` uses `bg-bg-warm`, 8px uppercase headers. `tbody` rows separated by `border-b border-border`. First column: `font-medium text-text`. Status column: `.good` = `#4A7A58 font-medium`, `.prog` = `text-gold font-medium`.

### ReflectionGrid (section 05)

2×2 grid, `max-w-[640px]`. Two variants:
- `.learned`: `bg-[#F0F5EF] border-[#C0D4B8]`, label color `#4A7A58`
- `.diff`: `bg-gold-pale border-gold-dim`, label color `text-gold`

---

## Shared Components

### CyclingWord (client)

```tsx
'use client'
// words: string[] prop
// Every 3400ms: fade opacity to 0 (480ms) → swap word → fade to 1
// Use Framer Motion animate={{ opacity }}
// Display in text-gold
```

### LiveCounter (client)

```tsx
'use client'
// setInterval 1000ms, increment seconds state
// Format: "12s on page" | "1m 04s on page" (past 60s)
// Styles: text-[10px] tracking-[0.14em] text-text-ghost tabular-nums
```

### Cursor (client)

```tsx
'use client'
// cursor-dot: 6×6px square, bg-text, snaps to mouse
// cursor-ring: 30×30px circle, gold border 1px, lerps behind (factor 0.11)
// On hover [data-interactive]: dot → gold, scale 1.5×; ring border deepens
// Add data-interactive to: initiative rows, principle rows, links, buttons
// cursor: none on everything via globals.css
// Mount in layout.tsx
```

### ScrollRail (client)

```tsx
'use client'
// Fixed 2px left edge, gold gradient, opacity 0.4
// height% = scrollY / (scrollHeight - innerHeight) * 100
// Mount in layout.tsx
```

### Rule

```tsx
// Horizontal flex: <hr/> + 4×4px gold diamond pip rotated 45° + <hr/>
// my-20
```

---

## Entrance Animations

All sections: `whileInView`, `once: true`, `amount: 0.07`

```tsx
<motion.div
  initial={{ opacity: 0, y: 10 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.07 }}
  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
>
```

Landing section elements: `animate` (not `whileInView`) for load-time entrance.

Case study page: wrap page content in:
```tsx
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
>
```

---

## Content Files

### `/lib/content.ts`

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
  focus: ['LCSA New Year Celebration — Apr 2026', 'ClubHub early validation'],
}

export type Status = 'active' | 'iterating' | 'archived'

export interface Initiative {
  id: string
  name: string
  descriptor: string
  status: Status
  year: string
  tags: string[]
  href?: string
}

export const INITIATIVES: Initiative[] = [
  {
    id: 'pmc',
    name: 'Product Management Club',
    descriptor: 'First-year president. Built the programming calendar from scratch, secured the CODAWorx partnership, and designed a case competition structure around real briefs.',
    status: 'active',
    year: '2025 —',
    tags: ['Leadership', 'Operations'],
    href: '/initiatives/pmc',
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
  { n: '01', text: 'Clarity before motion.',       note: 'Define the target before spending energy on it.' },
  { n: '02', text: 'Execution is the argument.',   note: 'Follow-through is where credibility is built.' },
  { n: '03', text: 'Systems outlast individuals.',  note: 'Build so the next person can run it without you.' },
  { n: '04', text: 'The ask is rarely the need.',  note: 'Understand the goal behind the request first.' },
  { n: '05', text: 'Proximity to the work.',        note: 'Strategy divorced from reality becomes fiction.' },
]

export const CONTACT = [
  { label: 'Email',    value: 'your@email.com',        href: 'mailto:your@email.com' },
  { label: 'LinkedIn', value: '/in/yourhandle',         href: 'https://linkedin.com/in/yourhandle' },
  { label: 'GitHub',   value: 'github.com/yourhandle',  href: 'https://github.com/yourhandle' },
]
```

### `/lib/pmc-content.ts`

```ts
export const PMC_VITALS = [
  { label: 'My Role',         value: 'Founder & President' },
  { label: 'Timeline',        value: 'Fall 2024 – Present' },
  { label: 'Scope',           value: '0 → active club' },
  { label: 'Key Partnership', value: 'CODAWorx (SaaS)' },
  { label: 'Members Reached', value: '35+ engaged' },
]

export const PMC_CHIPS = [
  { label: '0 → 1',                bg: '#EDE3CE', color: '#9A7D3A', border: '#C9B078' },
  { label: 'Community Building',    bg: '#EEF5EE', color: '#4A7A58', border: '#B8D4B8' },
  { label: 'Industry Partnerships', bg: '#F5F0E8', color: '#7A6030', border: '#C8B880' },
  { label: 'UW-Madison · 2024–25',  bg: '#EEE9E0', color: '#7A7168', border: '#CBC4B8' },
]

export const PMC_GAPS = [
  {
    icon: '📚',
    title: 'No Structured Learning',
    body: 'Students had no frameworks, no vocab, no practice with the core PM toolkit — discovery, PRDs, prioritization. Everyone was starting from zero, alone.',
  },
  {
    icon: '🤝',
    title: 'No Industry Access',
    body: 'No pipeline to actual PMs or product companies. Students couldn\'t get feedback on their thinking or see what real PM work looked like.',
  },
  {
    icon: '🎯',
    title: 'No Portfolio-Building',
    body: 'Unlike consulting clubs with case comps or engineering orgs with hackathons, aspiring PMs had no structured way to build something they could point to.',
  },
]

export const PMC_INSIGHTS = [
  {
    n: '1',
    title: 'Students needed reps, not lectures',
    body: 'Talking about PM frameworks in a passive setting wouldn\'t move the needle. Students needed to practice the actual work — diagnosing problems, writing specs, presenting solutions — to build real confidence and portfolio artifacts.',
  },
  {
    n: '2',
    title: 'Industry partnerships were the differentiator',
    body: 'Any club can run workshops. The thing that would set PMC apart was a real company, a real problem, and real stakes. That meant building an industry relationship before the club had any credibility.',
  },
  {
    n: '3',
    title: "The bar for 'engaged' had to be high",
    body: "A lot of campus clubs inflate membership numbers with sign-up lists. I defined success as active participation — showing up to workshops, doing the work, completing the competition. A quiet Slack join wasn't a win.",
  },
]

export const PMC_DECISIONS = [
  {
    area: 'Membership model',
    sub: 'Open to anyone or application-gated?',
    yes: 'Open recruitment with a high-engagement expectation set upfront. Lower barrier, but clear commitment required for competition teams.',
    no: 'Selective application process like consulting clubs. Too high a barrier for a brand-new org with no track record — would have killed early momentum.',
  },
  {
    area: 'Competition format',
    sub: 'Internal case comp vs. real company partnership?',
    yes: 'Real company (CODAWorx). Harder to secure, longer to design, but gives members a genuine artifact and a real relationship. The internship prize made it real.',
    no: "Internal fictional prompt. Easier to run, but hollow — nothing a member could point to as 'I solved a real company's problem.'",
  },
  {
    area: 'Workshop design',
    sub: 'Passive speaker panels vs. active skill-building?',
    yes: 'Active workshops with real deliverables — members practice writing problem statements, doing discovery, building roadmaps. Designed with Troy and Sebastian from CODAWorx.',
    no: 'Speaker panels and networking events. Easy to run, but low-skill-building ROI. Members leave inspired but not more capable.',
  },
]

export const PMC_TIMELINE = [
  {
    when: 'Summer 2024',
    title: 'Founding & Structure',
    body: "Filed org charter, drafted founding strategy doc, designed the curriculum syllabus, began outreach to potential industry partners. Built the Notion workspace before anyone else joined.",
  },
  {
    when: 'Fall 2024 — Weeks 1–3',
    title: 'Recruitment & Exec Board',
    body: 'Ran first recruitment cycle. Hired 3 exec board members through an interview process. Set the membership standard: open to join, but active participation required to stay on competition teams.',
  },
  {
    when: 'Fall 2024 — Weeks 4–8',
    title: 'Curriculum & Workshop Series',
    body: 'Ran the core PM curriculum — 3 workshops covering discovery & problem framing, writing PRDs, and presenting solutions to stakeholders. Designed in partnership with Troy Gates (COO, CODAWorx) and Sebastian Norback (former PM, CODAWorx).',
  },
  {
    when: 'Fall 2024 — Weeks 9–12',
    title: 'CODAWorx Case Competition',
    body: 'Teams presented solutions to a real CODAWorx product challenge. Judged by Troy and Sebastian. Winning team received an internship opportunity. Over 35 students participated across the workshop + competition arc.',
  },
  {
    when: 'Spring 2025 (Ongoing)',
    title: 'Cross-Club Collaboration & Year 2 Planning',
    body: 'Planning a cross-club product development sprint with the Software Engineering Club and Design Interactive Club, structured around real PM methodology practice. Building the Year 2 partnership pipeline.',
  },
]

export const PMC_RESULTS = [
  { num: '35+', label: 'Students engaged across\nworkshops & competition', alt: false },
  { num: '3',   label: 'Industry practitioners\nbrought in as partners',   alt: true  },
  { num: '1',   label: 'Real internship opportunity\ncreated for winning team', alt: true },
  { num: '3',   label: 'Workshop sessions +\nfull competition arc',        alt: true  },
]

export const PMC_GOALS = [
  { goal: 'Engaged member base',               target: '30+',           outcome: '35+',                        status: 'good', label: '✓ Exceeded' },
  { goal: 'Flagship competition completed',     target: '1 (Year 1)',    outcome: 'CODAWorx comp — done',        status: 'good', label: '✓ Exceeded' },
  { goal: 'Industry partner secured',           target: '1 real stakes', outcome: 'CODAWorx + internship prize', status: 'good', label: '✓ Exceeded' },
  { goal: 'Exec board built',                   target: '2–3 members',   outcome: '3 members hired',             status: 'good', label: '✓ Met'       },
  { goal: 'Curriculum documented & repeatable', target: 'Year 1',        outcome: 'Syllabus built, in progress', status: 'prog', label: '⟳ In Progress'},
  { goal: 'Cross-club collaboration',           target: 'Year 2',        outcome: 'Planning with SEC + DIC',     status: 'prog', label: '⟳ In Progress'},
]

export const PMC_REFLECTIONS = [
  {
    type: 'learned' as const,
    label: 'What I Learned',
    text: "The 'real stakes' frame was everything. Students engaged at a completely different level when the competition had an actual internship on the line. Incentive design isn't just for consumer apps — it applies to communities too.",
  },
  {
    type: 'learned' as const,
    label: 'What I Learned',
    text: 'Building the exec board before opening membership was one of the best structural calls I made. Having 3 people who owned specific areas meant the club didn\'t depend entirely on my bandwidth.',
  },
  {
    type: 'diff' as const,
    label: "What I'd Do Differently",
    text: "I would define 'engagement' more precisely from day one — attendance tracking, workshop completion rates, competition submission counts. I knew engagement was strong, but I didn't instrument it well enough to have clean retrospective data.",
  },
  {
    type: 'diff' as const,
    label: "What I'd Do Differently",
    text: "I'd start industry partnership outreach earlier — ideally the spring before the founding semester. Securing CODAWorx took longer than expected and created a time crunch for workshop design. Earlier runway = better quality.",
  },
]

export const PMC_FOUNDING_DOC = `North Star: PMC members should leave with something real — a framework they've practiced, a competition they've competed in, and a network they've started building.

Pillar 1 — Curriculum: Build a semester-long syllabus grounded in actual PM methodology (discovery, problem framing, PRDs, working with design/eng, roadmapping). Not slides. Active workshops.

Pillar 2 — Industry Partnership: Secure at least one company partner in Year 1 who will offer a real problem, real feedback, and a meaningful incentive for winners. Internship >> certificate.

Pillar 3 — Ops: Build an exec board of 3 so the club doesn't collapse if I'm unavailable. Establish application process, Notion wiki, and recurring meeting cadence before recruiting opens.

Success by end of Year 1: 30+ engaged members, 1 flagship competition completed, curriculum documented and repeatable.`
```

---

## SEO Metadata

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
  title: 'PMC Case Study — Ko Douangmala',
  description: 'How I built UW-Madison\'s Product Management Club from a blank org charter to 35+ engaged members in one semester.',
}
```

---

## Deployment

1. `git init && git remote add origin <your-repo>`
2. `git push -u origin main`
3. [vercel.com](https://vercel.com) → New Project → Import → Deploy
4. Auto-detects Next.js — zero config needed
5. Set custom domain: Project → Settings → Domains

---

## Build Order (recommended)

Work in this sequence to avoid blocked dependencies:

1. `globals.css` — all tokens, base resets, custom CSS classes
2. `layout.tsx` — fonts, Cursor, ScrollRail, metadata
3. `Rule`, `CyclingWord`, `LiveCounter` — shared primitives
4. Home page: `Landing` → `Initiatives` → `Principles` → `Contact` → `page.tsx`
5. Case study components one by one: `CaseNav` → `CaseHero` → `SideCard` → `Callout` → `InsightCards` → `DecisionTable` → `ArtifactBlock` → `Timeline` → `ResultsStrip` → `GoalsTable` → `ReflectionGrid`
6. Case study `page.tsx` — assemble all components
7. Final QA pass (checklist below)

---

## Quality Checklist

- [ ] Site fills full browser width — content band is 1080px max, not narrow
- [ ] Landing is two-column on desktop, single column on mobile
- [ ] PMC row shows `→` hint on hover, navigates to `/initiatives/pmc`
- [ ] Descriptor + tags reveal on initiative row hover — no buttons, no click required
- [ ] Margin annotation appears right of principle text on hover, hidden on mobile
- [ ] Cycling word fades smoothly between 4 phrases
- [ ] Live counter increments and formats past 60s correctly
- [ ] Custom cursor: square dot snaps, ring lags, both turn gold on interactive elements
- [ ] Gold left thread draws down on initiative row hover
- [ ] Hidden footer line invisible until scroll > 97%
- [ ] Case study sticky nav jumps to correct sections
- [ ] Gold progress bar tracks scroll on case study page
- [ ] `PMC` background lettermark visible in hero (warm bg color, not white)
- [ ] Vitals strip: 5 columns with dividing borders
- [ ] All 5 case study sections render with correct heading format (`01 /`)
- [ ] Sidebar cards align correctly on desktop, stack on mobile
- [ ] Decision table 3 columns on desktop, single column on mobile
- [ ] Timeline gold dots on all completed items
- [ ] Results strip: first stat in gold, rest in text-mid
- [ ] Goals table status column: green for ✓, gold for ⟳
- [ ] Reflection grid 2×2 on desktop, single column on mobile
- [ ] Fonts: Libre Baskerville for all serif elements, DM Sans for everything else
- [ ] No native cursor visible anywhere
- [ ] No layout shift on load (`next/font` handles subsetting)
- [ ] Vercel build passes with zero TypeScript errors
