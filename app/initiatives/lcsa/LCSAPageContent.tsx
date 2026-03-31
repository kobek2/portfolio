import Link from 'next/link'
import { ContentWrap } from '@/components/ContentWrap'

function Prose({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`cs-prose w-full min-w-0 max-w-none [&_p]:mb-5 [&_p]:text-[15px] [&_p]:font-normal [&_p]:leading-[1.9] [&_p]:text-text-mid [&_p:last-child]:mb-0 [&_strong]:font-medium [&_strong]:text-text [&_em]:italic ${className}`}
    >
      {children}
    </div>
  )
}

function SectionHead({ num, title }: { num: string; title: string }) {
  return (
    <div className="mb-6 md:mb-7">
      <div className="mb-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="font-sans text-[10px] font-normal tracking-[0.16em] text-text-ghost">{num}</span>
        <span className="font-sans text-[13px] text-border-mid">/</span>
      </div>
      <h2 className="font-serif text-[clamp(1.25rem,2.5vw,1.875rem)] font-normal leading-[1.2] tracking-[-0.01em] text-text text-balance">
        {title}
      </h2>
      <div className="mt-3 border-b border-border md:mt-4" />
    </div>
  )
}

function SideCard({
  label,
  children,
  labelClassName = 'text-text-ghost',
}: {
  label: string
  children: React.ReactNode
  labelClassName?: string
}) {
  return (
    <div className="min-w-0 rounded-md border border-border bg-bg-warm px-4 py-4 sm:px-[22px] sm:py-5">
      <div
        className={`mb-3.5 border-b border-border pb-3 text-[8px] font-medium uppercase tracking-[0.22em] ${labelClassName}`}
      >
        {label}
      </div>
      {children}
    </div>
  )
}

function SideUl({ children }: { children: React.ReactNode }) {
  return <ul className="m-0 list-none space-y-2.5 p-0">{children}</ul>
}

function SideLi({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-4 text-[13px] font-medium leading-[1.65] text-text before:absolute before:left-0 before:top-[0.32em] before:text-[18px] before:font-bold before:leading-none before:text-gold before:content-['·']">
      {children}
    </li>
  )
}

const VITALS = [
  { label: 'My Role', val: 'External President' },
  { label: 'Timeline', val: '2024 – Present' },
  { label: 'Funds Raised', val: '~$6,000' },
  { label: 'Events Planned', val: '13 events' },
] as const



const RESULTS_STRIP = [
  { num: '~$6K', label: 'Raised across\nsemesters' },
  { num: '13+', label: 'Events\nplanned & run' },
  { num: '150+', label: 'New Year\nattendees (proj.)' },
  { num: '5', label: 'New interns building on the community' },
] as const

export function LCSAPageContent() {
  return (
    <>
      <div className="relative">
        <ContentWrap>
          <div className="relative min-w-0 pb-10 pt-12 sm:pb-[60px] sm:pt-[72px]">
            <div className="mb-6 flex flex-wrap gap-2">
              <span className="border border-border bg-bg-warm px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-text-dim">
                Community · Culture · Leadership
              </span>
              <span className="border border-border bg-gold-pale px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-gold">
                External President
              </span>
              <span className="border border-border bg-bg-warm px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-text-mid">
                UW-Madison · 2024–Present
              </span>
            </div>
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.14em] text-text-dim sm:mb-4">
              Lao & Cambodian Student Association · External President
            </p>
            <h1 className="mb-5 max-w-[42rem] font-serif text-[clamp(1.65rem,5vw,3.125rem)] font-normal leading-[1.12] tracking-[-0.01em] text-text text-balance sm:mb-[22px]">
              Finding Home, Then <em className="not-italic text-gold">Building</em> It for Everyone Else
            </h1>
            <p className="mb-0 max-w-[36rem] font-serif text-[clamp(0.95rem,2.8vw,1.0625rem)] font-normal leading-[1.78] text-text-mid sm:text-[17px]">
              I came to UW-Madison looking for a place that felt like me. LCSA gave me that. So I stayed, took on more,
              and helped build something worth celebrating. Two semesters of cross-cultural events, nearly $6,000
              raised, and a New Year celebration that 150+ people called home for a night did that.
            </p>
            <div className="mt-8 grid grid-cols-2 border-y border-border-mid sm:mt-10 md:flex md:flex-nowrap">
              {VITALS.map((v, i) => {
                const last = i === VITALS.length - 1
                return (
                  <div
                    key={v.label}
                    className={`min-w-0 px-2 py-4 sm:px-0 sm:py-[18px] md:flex-1 ${i % 2 === 0 ? 'border-r border-border' : ''} ${i < 2 ? 'border-b border-border md:border-b-0' : ''} ${!last ? 'md:border-r md:border-border' : ''} ${i > 0 ? 'md:pl-5' : ''}`}
                  >
                    <div className="mb-1.5 text-[8px] font-medium uppercase tracking-[0.2em] text-text-ghost">
                      {v.label}
                    </div>
                    <div className="break-words text-[12px] font-medium leading-[1.35] text-text sm:text-[13px]">
                      {v.val}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </ContentWrap>
      </div>

      <ContentWrap>
        <section id="lcsa-origin" className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <SectionHead num="01" title="Where This Started" />
          <div className="grid grid-cols-1 items-start gap-6 min-[781px]:grid-cols-[minmax(0,1fr)_minmax(0,260px)] min-[781px]:gap-8">
            <Prose>
              <p>
                I grew up in Edina, Minnesota. It&apos;s a suburb that&apos;s as close to a monoculture as you can get.
                Predominantly white, predominantly the same. I spent years being one of the only Cambodian students in any room I
                walked into. <strong>You learn to code-switch early. You learn to shrink certain parts of yourself so you fit.</strong>
              </p>
            </Prose>
          </div>
          <blockquote className="my-8 max-w-[40rem] border-l-2 border-gold bg-gold-pale px-4 py-4 font-serif text-[clamp(1.05rem,2vw,1.35rem)] font-normal leading-snug text-text sm:px-6 sm:py-5">
            I came to UW-Madison looking for a community that felt like home, outside of home.
          </blockquote>
          <Prose>
            <p>
              Finding LCSA was the something I felt like I could just show up to some events, but for the first time in a long time,
              I didn&apos;t have to explain myself. The food, people, and culture made it feel like I was back at home, with my relatives at a family gathering.
            </p>
            <p>
              The next semester, LCSA opened intern applications. I applied without overthinking it.I figured it
              would teach me how student orgs actually worked, which was useful context as I was simultaneously building
              PMC from scratch.{' '}
              <strong>I went in thinking I&apos;d learn operations. I ended up caring about the mission.</strong>
            </p>
            <p>
              When board elections came around, I initially ran for Outreach Chair. I wanted to connect LCSA with
              other clubs and build a more collaborative campus community. But during our first board meeting, I
              learned the External President position was open. Given that I was already navigating RSO rules and
              university systems through PMC, I stepped in. It was a natural fit, even if the timing was ambitious with all that was going on.
            </p>
          </Prose>
        </section>

        <section id="lcsa-role" className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <SectionHead num="02" title="What External President Actually Means" />
          <Prose>
            <p>
              The &quot;external&quot; in External President means I own everything that happens between LCSA and the rest of the university: other clubs, cultural organizations, university administration, grant bodies, and community partners.
              If PMC taught me how to build a product, LCSA taught me how to represent a community.
            </p>
          </Prose>
          <div className="relative mt-8 w-full min-w-0 max-w-[40rem]">
            <div className="absolute bottom-0 left-3.5 top-2 w-px bg-border" aria-hidden />
            <div className="relative pb-8 pl-[46px]">
              <div className="absolute left-2 top-1 h-[13px] w-[13px] rounded-full border-[1.5px] border-border-mid bg-bg" aria-hidden />
              <div className="mb-1 text-[9px] font-medium uppercase tracking-[0.14em] text-text-ghost">
                Spring 2024 — Onboarding
              </div>
              <div className="mb-1.5 text-sm font-medium text-text">Intern → External President</div>
              <p className="m-0 text-[13px] font-normal leading-[1.75] text-text-mid">
                Started as an intern learning how LCSA operates. With my experience running PMC, I stepped into External President given my existing RSO knowledge.
              </p>
            </div>
            <div className="relative pb-8 pl-[46px]">
              <div
                className="absolute left-2 top-1 h-[13px] w-[13px] rounded-full border-[1.5px] border-gold bg-gold"
                aria-hidden
              />
              <div className="mb-1 text-[9px] font-medium uppercase tracking-[0.14em] text-text-ghost">
                Fall 2024 — Semester 1
              </div>
              <div className="mb-1.5 text-sm font-medium text-text">First Events as External President</div>
              <p className="m-0 text-[13px] font-normal leading-[1.75] text-text-mid">
                Planned and executed two club collaboration events. Coordinated outreach, logistics, and
                community partnerships. Established a stronger relationship between LCSA and the other clubs on campus. Raised 
                nearly $1,000 through fundraising efforts, and helped plan internal events like general member meetings and socials. 
              </p>
            </div>
            <div className="relative pb-8 pl-[46px] last:pb-0">
              <div
                className="absolute left-2 top-1 h-[13px] w-[13px] rounded-full border-[1.5px] border-gold bg-gold"
                aria-hidden
              />
              <div className="mb-1 text-[9px] font-medium uppercase tracking-[0.14em] text-text-ghost">
                Spring 2025 — Semester 2
              </div>
              <div className="mb-1.5 text-sm font-medium text-text">Flagship: Lao & Khmer New Year</div>
              <p className="m-0 text-[13px] font-normal leading-[1.75] text-text-mid">
                Led coordination for LCSA&apos;s biggest event of the year: a full cultural celebration with 150+ expected attendees, external dance groups, cultural org partnerships, a keynote alum speaker, food, and a traditional water ceremony.
                Secured $5,000 in grants to help cover the costs of the event.
              </p>
            </div>
          </div>
        </section>

        <section id="lcsa-events" className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <SectionHead num="03" title="The Events We Built" />
          <Prose>
            <p>
              Every event I planned had the same design principle underneath:{' '}
              <strong>culture is strongest when it&apos;s shared.</strong> Collaborating with other clubs on campus
              isn&apos;t just a fun activity, it&apos;s two communities deciding that the things that make them different
              can also be the reason they become closer.
            </p>
            <p>
              The second semester pushed that idea further: bigger room, more moving pieces, more people who
              didn&apos;t grow up with these holidays but wanted to honor them anyway.
            </p>
          </Prose>
        </section>

        <section id="lcsa-newyear" className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <SectionHead num="04" title="Lao & Khmer New Year — The Flagship" />
          <div className="grid grid-cols-1 items-start gap-6 min-[781px]:grid-cols-[minmax(0,1fr)_minmax(0,260px)] min-[781px]:gap-8">
            <Prose>
              <p>
                New Year wasn&apos;t &ldquo;another event on the todo list.&rdquo; It was the moment where grants, honoraria,
                outside dance groups, catering contracts, and university risk policies all had to line up on the same night while still feeling like a family celebration.
              </p>
            </Prose>
            <div className="flex max-[780px]:order-first min-w-0 flex-col gap-3 min-[781px]:max-w-[260px] min-[781px]:justify-self-end">
              <SideCard label="What shipped" labelClassName="text-text-mid">
                <SideUl>
                  <SideLi>150+ projected attendees</SideLi>
                  <SideLi>External performers & cultural org partners</SideLi>
                  <SideLi>Keynote alum + program arc</SideLi>
                  <SideLi>Food, logistics, traditional water ceremony</SideLi>
                  <SideLi>Grant package & reconciliation trail</SideLi>
                </SideUl>
              </SideCard>
            </div>
          </div>

        </section>

        <section className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <SectionHead num="05" title="By the Numbers" />
          <div className="grid grid-cols-2 gap-0.5 border border-border bg-border min-[781px]:grid-cols-4">
            {RESULTS_STRIP.map((r) => (
              <div key={r.label} className="min-w-0 bg-bg-warm px-3 py-5 text-center sm:px-[18px] sm:py-7">
                <div className="mb-1.5 font-serif text-[clamp(1.75rem,7vw,2.75rem)] font-normal leading-none text-gold sm:mb-2">
                  {r.num}
                </div>
                <div className="whitespace-pre-line text-[8px] font-normal uppercase leading-[1.5] tracking-[0.1em] text-text-dim sm:text-[9px] sm:leading-[1.55] sm:tracking-[0.12em]">
                  {r.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="lcsa-reflections" className="scroll-mt-20 md:scroll-mt-16">
          <SectionHead num="06" title="Reflections" />
          <Prose className="mb-8">
            <p>
            LCSA wasn&apos;t a random endeavor I happened to stumble upon. It was the place I practiced the same skills PMC needed: 
            structure, stakeholder management, and storytelling. And most importantly, the same mission: building a community of like-minded people.
            </p>
          </Prose>
        </section>

        <footer className="mt-12 border-t border-border pb-[min(12vh,6rem)] pt-10 sm:pt-12">
          <p className="m-0 mb-8 max-w-[40rem] text-[13px] font-normal leading-[1.75] text-text-mid">
            For LCSA updates and community photos, find the student association through UW-Madison&apos;s student org
            directory and campus social channels. Or, find us at lcsa_uw on Instagram!
          </p>
          <div className="flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-1 text-[11px] tracking-[0.06em] text-text-mid">
                Kobe Thou · Lao & Cambodian Student Association, UW-Madison
              </div>
              <div className="text-[11px] tracking-[0.06em] text-text-dim">External President</div>
            </div>
            <Link
              href="/"
              data-interactive
              className="inline-block border border-border bg-transparent px-5 py-2.5 text-[11px] font-normal tracking-[0.06em] text-text-mid no-underline transition-colors hover:border-border-mid hover:text-text"
            >
              ← All Initiatives
            </Link>
          </div>
        </footer>
      </ContentWrap>
    </>
  )
}
