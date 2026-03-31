import Link from 'next/link'
import { ContentWrap } from '@/components/ContentWrap'
import {
  PMC_ARTIFACTS,
  PMC_GAPS,
  PMC_GOALS_TABLE,
  PMC_INSIGHTS,
  PMC_REFLECTIONS,
  PMC_REFLECTIONS_INTRO,
  PMC_REFLECTIONS_WHAT_NEXT,
  PMC_RESULTS_CALLOUT,
  PMC_RESULTS_INTRO,
  PMC_RESULTS_STRIP,
  PMC_SEMESTER1_BRIGHT_SPOTS,
  PMC_SEMESTER1_EVENTS,
  PMC_SEMESTER1_HONEST_READ,
  PMC_SEMESTER1_NUMBERS,
  PMC_VITALS,
  PMC_WHAT_CHANGED,
} from '@/lib/pmc-content'

/** Case-study body: full ContentWrap width so prose + grids + callouts share one edge */
function Prose({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`cs-prose w-full min-w-0 max-w-none [&_p]:mb-5 [&_p]:text-[15px] [&_p]:font-normal [&_p]:leading-[1.9] [&_p]:text-text-mid [&_p:last-child]:mb-0 [&_strong]:font-medium [&_strong]:text-text [&_em]:italic ${className}`}
    >
      {children}
    </div>
  )
}

function CaseHeading({ title }: { title: string }) {
  return (
    <h2 className="mb-6 border-b border-border pb-3.5 font-serif text-[clamp(1.25rem,2.5vw,1.875rem)] font-normal leading-[1.2] tracking-[-0.01em] text-text text-balance md:mb-7 md:pb-4">
      {title}
    </h2>
  )
}

function SideCard({
  label,
  items,
  className = '',
  labelClassName = 'text-text-ghost',
}: {
  label: string
  items: React.ReactNode
  className?: string
  labelClassName?: string
}) {
  return (
    <div
      className={`min-w-0 rounded-md border border-border bg-bg-warm px-4 py-4 sm:px-[22px] sm:py-5 ${className}`}
    >
      <div
        className={`mb-3.5 border-b border-border pb-3 text-[8px] font-medium uppercase tracking-[0.22em] ${labelClassName}`}
      >
        {label}
      </div>
      <ul className="m-0 list-none p-0">{items}</ul>
    </div>
  )
}

function SideLi({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <li
      className={`relative mb-[7px] pl-4 text-[13px] font-medium leading-[1.65] text-text last:mb-0 before:absolute before:left-0 before:top-[0.32em] before:text-[18px] before:font-bold before:leading-none before:text-gold before:content-['·'] ${className}`}
    >
      {children}
    </li>
  )
}

export function PMCPageContent() {
  return (
    <>
      <div className="relative">
        <ContentWrap>
          <div className="relative min-w-0 pb-10 pt-12 sm:pb-[60px] sm:pt-[72px]">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_2.75rem] lg:items-stretch lg:gap-x-6 xl:grid-cols-[minmax(0,1fr)_3.25rem] xl:gap-x-8">
              <div className="relative z-[1] min-w-0">
                <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.14em] text-text-dim sm:mb-4">
                  UW-Madison Product Management Club
                </p>
                <h1 className="mb-5 max-w-[42rem] font-serif text-[clamp(1.65rem,5vw,3.125rem)] font-normal leading-[1.12] tracking-[-0.01em] text-text text-balance sm:mb-[22px] lg:max-w-[38rem] xl:max-w-[42rem]">
                Building a PM Club That Actually Worked — On the Second Try
                </h1>
                <p className="mb-0 max-w-[36rem] font-serif text-[clamp(0.95rem,2.8vw,1.0625rem)] font-normal leading-[1.78] text-text-mid sm:text-[17px]">
                It started with a dormant club, three unanswered emails, and an organization that was set to expire. Before a single event happened, there were months of investigation, logistics, and groundwork. The first semester taught us what didn&apos;t work. The second built something students actually showed up for.
                </p>
              </div>

              <div
                className="pointer-events-none relative hidden min-h-0 min-w-0 select-none overflow-y-clip overflow-x-visible lg:block"
                aria-hidden
              >
                <div className="absolute inset-0 flex items-center justify-end overflow-visible">
                  <span
                    className="inline-block origin-center rotate-90 whitespace-nowrap font-sans font-bold leading-none tracking-[-0.06em] text-border-mid/25"
                    style={{
                      fontSize: 'clamp(4.25rem, min(36vh, 28vw), 10.5rem)',
                    }}
                  >
                    PMC
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 border-y border-border-mid sm:mt-10 md:flex md:flex-nowrap">
              {PMC_VITALS.map((v, i) => {
                const last = i === PMC_VITALS.length - 1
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
        <section id="cs-context" className="mb-12 max-md:scroll-mt-24 md:mb-16 md:scroll-mt-20">
          <CaseHeading title="Context & Background" />
          <div className="grid grid-cols-1 items-start gap-6 min-[781px]:grid-cols-[minmax(0,1fr)_minmax(0,260px)] min-[781px]:items-start min-[781px]:gap-8">
            <Prose>
              <p>
                I came to UW-Madison with a strong interest in product management but quickly ran into a wall:
                there was <strong>nowhere on campus to learn it</strong>. Other disciplines had clubs, case
                competitions, and industry mentors. PM had nothing. Students interested in breaking into product
                were left to figure it out alone through YouTube videos, cold emails, and hoping their resume stood out.
              </p>
              <p>
                Rather than waiting for something to exist, I decided to build it. In Fall 2025, I founded the
                UW-Madison Product Management Club (PMC), not as a social group, but as a structured learning
                organization with a real curriculum, real industry exposure, and real stakes for members who wanted
                to break into PM.
              </p>
              <p>
                The challenge wasn&apos;t just building a club. It was building something students would{' '}
                <em>actually show up for</em>. In an environment already crowded with competing clubs,
                consulting orgs, and case competitions pulling at the same ambitious students, I had to make PMC something that was worth joining.
              </p>
            </Prose>
            <div className="flex max-[780px]:order-first min-w-0 flex-col gap-3 min-[781px]:max-w-[260px] min-[781px]:justify-self-end">
              <SideCard
                label="Starting Point"
                items={
                  <>
                    <SideLi>No existing PM club at UW-Madison</SideLi>
                    <SideLi>No budget, no members, no name recognition</SideLi>
                    <SideLi>No industry contacts established</SideLi>
                    <SideLi>Competitive campus club landscape</SideLi>
                  </>
                }
              />
              <SideCard
                label="What I Owned"
                items={
                  <>
                    <SideLi>Vision, strategy, and operations</SideLi>
                    <SideLi>Recruitment & membership pipeline</SideLi>
                    <SideLi>Curriculum & syllabus design</SideLi>
                    <SideLi>All external partnerships</SideLi>
                    <SideLi>Exec board hiring (5 members)</SideLi>
                  </>
                }
              />
            </div>
          </div>
        </section>

        <section id="cs-problem" className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <CaseHeading title="Before Day One: Investigating the Problem" />
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="w-full min-w-0 pt-2.5 pb-6 md:pt-3 md:pb-8">
              <Prose>
                <p>
                The club didn&apos;t start in September. It started months earlier, when I realized there was no PM club at UW-Madison and decided to find out why. Before building anything, I spent time understanding what students actually needed. I talked to
                  peers who were interested in breaking into PM, looked at what existing orgs on campus offered, and
                  studied what other university PM clubs were doing well. Three distinct gaps emerged.
                </p>
              </Prose>
            </div>

          <div className="grid grid-cols-1 gap-0.5 bg-border min-[781px]:grid-cols-3">
            {PMC_GAPS.map((c) => (
              <div key={c.title} className="min-w-0 border border-border bg-bg-warm px-4 py-5 sm:px-5 sm:py-6">
                <div className="mb-2 font-serif text-sm font-normal leading-[1.3] text-text">{c.title}</div>
                <div className="text-xs font-normal leading-[1.7] text-text-dim">{c.body}</div>
              </div>
            ))}
          </div>

          <div className="w-full min-w-0 border-l-2 border-gold-dim bg-gold-pale px-4 py-4 sm:px-6 sm:py-5">
            <div className="mb-2.5 text-[8px] font-medium uppercase tracking-[0.22em] text-gold">
              The Core Problem Statement
            </div>
            <p className="m-0 font-serif text-base font-normal leading-[1.7] text-text">
              UW-Madison students interested in product management have no structured on-campus path to develop PM
              skills, access industry mentorship, or build a portfolio, leaving them at a systematic disadvantage
              compared to peers at schools with established PM programs.
            </p>
          </div>

          <p className="m-0 w-full min-w-0 text-[15px] font-normal leading-[1.85] text-text-mid">
            This framing mattered. It meant the club couldn&apos;t just be a networking org or a speaker series; it needed to solve all three gaps simultaneously.
          </p>

          <div className="flex w-full min-w-0 flex-col gap-0.5">
            {PMC_INSIGHTS.map((ins) => (
              <div
                key={ins.n}
                className="grid min-w-0 grid-cols-[minmax(0,2.25rem)_1fr] gap-3 border border-border bg-bg-warm px-4 py-4 transition-colors hover:border-border-mid sm:grid-cols-[40px_1fr] sm:gap-4 sm:px-[22px] sm:py-5"
              >
                <div className="pt-0.5 font-serif text-[30px] leading-none text-text-ghost">{ins.n}</div>
                <div>
                  <div className="mb-1.5 text-[13px] font-medium text-text">{ins.title}</div>
                  <p className="m-0 text-[13px] font-normal leading-[1.75] text-text-mid">{ins.body}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>

        <section id="cs-semester-1" className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <CaseHeading title="Semester 1 — What We Tried and What Happened" />
          <div className="flex flex-col gap-10 md:gap-12">
            <div className="grid grid-cols-1 items-start gap-6 min-[781px]:grid-cols-[minmax(0,1fr)_minmax(0,260px)] min-[781px]:gap-8">
              <div className="min-w-0">
                <Prose>
                  <p>
                    The first semester had a strong opening and a slow collapse. We tabled at the Kohl Center and
                    the Business School Welcome Events, with 160 interest form signups total. There were 30
                    students who showed up to the first event, which is an expected 20% retention rate from interest forms.
                  </p>
                  <p>
                    Then the drop started. Each event lost roughly half the room. 30 became 15, 15 became 8, 8 became
                    5. By the end of the semester, we had a core handful of people who kept showing up, but that was
                    it.
                  </p>
                  <p>
                    We were running curriculum nights: presentations on PM frameworks, Agile, Scrum, and product
                    thinking. The content wasn&apos;t wrong, but the format was. A lot of our members didn&apos;t
                    actually know what product management was yet, so abstract frameworks landed flat. There was no
                    deliverable, no momentum, and no reason to come back that was stronger than whatever else was on a
                    Wednesday night.
                  </p>
                  <p>
                    We were also figuring out curriculum design in real time, which showed. Every week we were
                    diagnosing the previous event and trying to adjust for the next one, not from a position of confidence, but from a position of genuinely not knowing what was going to work.
                  </p>
                </Prose>
              </div>
              <div className="flex max-[780px]:order-first min-w-0 flex-col gap-3 min-[781px]:max-w-[260px] min-[781px]:justify-self-end">
                <SideCard
                  label="The Numbers"
                  labelClassName="text-text-mid"
                  items={
                    <>
                      {PMC_SEMESTER1_NUMBERS.map((line) => (
                        <SideLi key={line}>{line}</SideLi>
                      ))}
                    </>
                  }
                />
                <SideCard
                  label="Bright Spots"
                  labelClassName="text-text-mid"
                  items={
                    <>
                      {PMC_SEMESTER1_BRIGHT_SPOTS.map((line) => (
                        <SideLi key={line} className="font-normal text-text-mid">
                          {line}
                        </SideLi>
                      ))}
                    </>
                  }
                />
              </div>
            </div>

            <div className="w-full min-w-0">
              <h3 className="mb-6 font-serif text-[clamp(1.15rem,2.2vw,1.5rem)] font-normal leading-snug tracking-[-0.01em] text-text">
                Event by Event — Fall 2024
              </h3>
              <div className="relative w-full min-w-0 max-w-[min(100%,40rem)]">
                <div className="absolute bottom-0 left-3.5 top-2 w-px bg-border" aria-hidden />
                {PMC_SEMESTER1_EVENTS.map((e) => (
                  <div key={`${e.when}-${e.title}`} className="relative pb-8 pl-[46px] last:pb-0">
                    <div
                      className="absolute left-2 top-1 h-[13px] w-[13px] rounded-full border-[1.5px] border-gold bg-gold"
                      aria-hidden
                    />
                    <div className="mb-1 text-[9px] font-medium uppercase tracking-[0.14em] text-text-ghost">
                      {e.when}
                    </div>
                    <div className="mb-1.5 text-sm font-medium text-text">{e.title}</div>
                    <p className="m-0 text-[13px] font-normal leading-[1.75] text-text-mid">{e.body}</p>
                  </div>
                ))}
              </div>

              <aside className="mt-10 w-full min-w-0 border-l-2 border-gold bg-gold-pale px-4 py-5 sm:px-6 sm:py-6">
                <p className="mb-3 text-[8px] font-medium uppercase tracking-[0.22em] text-gold">
                  {PMC_SEMESTER1_HONEST_READ.eyebrow}
                </p>
                <blockquote className="m-0 max-w-none font-serif text-[clamp(1rem,2.1vw,1.1875rem)] font-normal not-italic leading-[1.85] text-text-mid">
                  {PMC_SEMESTER1_HONEST_READ.quote}
                </blockquote>
              </aside>
            </div>
          </div>
        </section>

        <section id="cs-approach" className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <CaseHeading title="What Changed and Why" />
          <div className="flex flex-col gap-8 md:gap-9">
            <Prose>
              <p>
                Going into Spring 2026, we scrapped the open-membership, passive-curriculum model entirely. The
                diagnosis was clear enough: no deliverable, no stakes, no reason to keep coming back. The solution
                wasn&apos;t better slides, it was a completely different structure.
              </p>
              <p>
                Three things changed at once: we went application-based, we locked in a real company partner before
                recruitment opened, and we redesigned everything around the case competition format rather than
                treating it as a future add-on.
              </p>
            </Prose>

            <div className="w-full min-w-0 overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch]">
              <div className="flex min-w-[min(100%,42rem)] flex-col gap-px border border-border bg-border">
                <div className="grid grid-cols-1 gap-px bg-border min-[781px]:grid-cols-[minmax(11rem,1.15fr)_1fr_1fr]">
                  <div className="bg-bg-warm px-4 py-3 text-[8px] font-medium uppercase tracking-[0.2em] text-text-mid min-[781px]:px-5 min-[781px]:py-3.5">
                    Decision
                  </div>
                  <div className="bg-bg-warm px-4 py-3 text-[8px] font-medium uppercase tracking-[0.2em] text-text-mid min-[781px]:px-5 min-[781px]:py-3.5">
                    Spring 2026
                  </div>
                  <div className="bg-bg-warm px-4 py-3 text-[8px] font-medium uppercase tracking-[0.2em] text-text-mid min-[781px]:px-5 min-[781px]:py-3.5">
                    Fall 2024
                  </div>
                </div>
                {PMC_WHAT_CHANGED.map((row) => (
                  <div
                    key={row.title}
                    className="grid grid-cols-1 gap-px bg-border min-[781px]:grid-cols-[minmax(11rem,1.15fr)_1fr_1fr]"
                  >
                    <div className="bg-bg px-4 py-5 min-[781px]:px-5">
                      <div className="mb-1 text-[13px] font-semibold text-text">{row.title}</div>
                      <div className="text-[12px] font-normal leading-snug text-text-dim">{row.sub}</div>
                    </div>
                    <div className="flex min-h-[8.5rem] flex-col bg-bg px-4 py-5 min-[781px]:px-5">
                      <p className="m-0 flex-1 text-[12.5px] font-normal leading-[1.7] text-text-mid">{row.spring}</p>
                      <span className="mt-4 inline-flex w-fit items-center gap-1 border border-gold-dim bg-gold-pale px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.14em] text-gold">
                        <span aria-hidden>✓</span> Spring 2026
                      </span>
                    </div>
                    <div className="flex min-h-[8.5rem] flex-col bg-bg px-4 py-5 min-[781px]:px-5">
                      <p className="m-0 flex-1 text-[12.5px] font-normal leading-[1.7] text-text-mid">{row.fall}</p>
                      <span className="mt-4 inline-flex w-fit border border-border bg-bg-warm px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.14em] text-text-dim">
                        Fall 2024
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="cs-pmc-artifacts" className="w-full min-w-0 scroll-mt-20 md:scroll-mt-16">
              <h3 className="mb-3 font-serif text-[clamp(1.15rem,2.2vw,1.5rem)] font-normal leading-snug tracking-[-0.01em] text-text">
                Work Samples
              </h3>
              <p className="m-0 mb-6 w-full min-w-0 text-[15px] font-normal leading-[1.9] text-text-mid">
                A few representative PDFs from the Spring &apos;26 CODAWorx arc. It&apos;s not an exhaustive list of everything we
                produced, but the same workshop decks and master plan we used in-session and to stay aligned with our
                partner.
              </p>
              <div className="grid grid-cols-1 gap-3 min-[700px]:grid-cols-3">
                {PMC_ARTIFACTS.map((doc) => (
                  <a
                    key={doc.href}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-interactive
                    className="group flex min-h-0 min-w-0 flex-col border border-border bg-bg p-4 no-underline transition-colors hover:border-border-mid hover:bg-bg-warm sm:p-5"
                  >
                    <span className="mb-2 text-[8px] font-medium uppercase tracking-[0.18em] text-text-ghost">
                      {doc.kind}
                    </span>
                    <span className="mb-2 text-[13px] font-semibold leading-snug text-text group-hover:text-gold">
                      {doc.title}
                    </span>
                    <span className="mb-4 flex-1 text-[12px] font-normal leading-[1.65] text-text-mid">
                      {doc.description}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-gold">
                      Open PDF <span aria-hidden>↗</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="cs-results" className="mb-12 scroll-mt-20 md:mb-16 md:scroll-mt-16">
          <CaseHeading title="Results" />
          <div className="flex flex-col gap-8 md:gap-9">
          <p className="m-0 w-full min-w-0 text-[15px] font-normal leading-[1.85] text-text-mid">
            {PMC_RESULTS_INTRO}
          </p>

          <div className="grid grid-cols-2 gap-0.5 border border-border bg-border min-[781px]:grid-cols-4">
            {PMC_RESULTS_STRIP.map((r) => (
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

          <div className="w-full min-w-0 overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch]">
            <table className="w-full min-w-[36rem] border-collapse text-left text-[12px] md:text-[13.5px]">
            <thead>
              <tr>
                <th className="border-b border-border-mid bg-bg-warm px-3.5 py-2.5 text-left text-[8px] font-medium uppercase tracking-[0.18em] text-text-ghost">
                  Goal
                </th>
                <th className="border-b border-border-mid bg-bg-warm px-3.5 py-2.5 text-left text-[8px] font-medium uppercase tracking-[0.18em] text-text-ghost">
                  Target
                </th>
                <th className="border-b border-border-mid bg-bg-warm px-3.5 py-2.5 text-left text-[8px] font-medium uppercase tracking-[0.18em] text-text-ghost">
                  Outcome
                </th>
                <th className="border-b border-border-mid bg-bg-warm px-3.5 py-2.5 text-left text-[8px] font-medium uppercase tracking-[0.18em] text-text-ghost">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {PMC_GOALS_TABLE.map((r) => (
                <tr key={r.goal}>
                  <td className="border-b border-border px-3.5 py-3 font-medium text-text align-top leading-normal">
                    {r.goal}
                  </td>
                  <td className="border-b border-border px-3.5 py-3 align-top leading-normal text-text-mid">
                    {r.target}
                  </td>
                  <td className="border-b border-border px-3.5 py-3 align-top leading-normal text-text-mid">
                    {r.outcome}
                  </td>
                  <td
                    className={`border-b border-border px-3.5 py-3 align-top font-medium leading-normal ${
                      r.status === 'good' ? 'text-[#4F7942]' : 'text-gold'
                    }`}
                  >
                    {r.label}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>

          <div className="w-full min-w-0 border-l-2 border-gold bg-gold-pale px-4 py-4 sm:px-6 sm:py-5">
            <div className="mb-2.5 text-[8px] font-medium uppercase tracking-[0.22em] text-gold">
              {PMC_RESULTS_CALLOUT.eyebrow}
            </div>
            <p className="m-0 font-serif text-base font-normal not-italic leading-[1.7] text-text">
              {PMC_RESULTS_CALLOUT.quote}
            </p>
          </div>
          </div>
        </section>

        <section id="cs-reflections" className="scroll-mt-20 md:scroll-mt-16">
          <CaseHeading title="Reflections" />
          <div className="flex flex-col gap-8 md:gap-9">
          <p className="m-0 w-full min-w-0 text-[15px] font-normal leading-[1.85] text-text-mid">
            {PMC_REFLECTIONS_INTRO}
          </p>

          <div className="grid w-full min-w-0 grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
            {PMC_REFLECTIONS.map((r, i) => (
              <div
                key={i}
                className={`min-w-0 px-4 py-4 sm:px-5 sm:py-[1.125rem] ${
                  r.type === 'learned' ? 'bg-[#F0F5EF]' : 'bg-gold-pale'
                }`}
              >
                <div
                  className={`mb-2 text-[8px] font-medium uppercase tracking-[0.18em] ${
                    r.type === 'learned' ? 'text-text-dim' : 'text-gold'
                  }`}
                >
                  {r.label}
                </div>
                <p className="m-0 text-[13px] font-normal leading-[1.78] text-text-mid">{r.text}</p>
              </div>
            ))}
          </div>

          <div className="w-full min-w-0">
            <h3 className="mb-3.5 font-sans text-[13px] font-semibold text-text">
              {PMC_REFLECTIONS_WHAT_NEXT.title}
            </h3>
            <p className="m-0 mb-4 w-full min-w-0 text-[15px] font-normal leading-[1.85] text-text-mid">
              {PMC_REFLECTIONS_WHAT_NEXT.p1}
            </p>
            <p className="m-0 w-full min-w-0 text-[15px] font-normal leading-[1.85] text-text-mid">
              {PMC_REFLECTIONS_WHAT_NEXT.p2BeforeClubHub}
              <strong className="font-medium text-text">ClubHub</strong>
              {PMC_REFLECTIONS_WHAT_NEXT.p2AfterClubHub}
            </p>
          </div>
          </div>
        </section>

        <footer className="mt-12 border-t border-border pb-[min(12vh,6rem)] pt-10 sm:pt-12">
          <p className="m-0 mb-8 max-w-[40rem] text-[13px] font-normal leading-[1.75] text-text-mid">
            To follow PMC, find us at{' '}
            <a
              href="https://www.instagram.com/pmcuw/"
              target="_blank"
              rel="noopener noreferrer"
              data-interactive
              className="font-medium text-text underline decoration-border-mid underline-offset-[3px] transition-colors hover:text-gold hover:decoration-gold-dim"
            >
              Instagram
            </a>
            {' · '}
            <a
              href="https://www.linkedin.com/company/product-management-club-at-uw-madison"
              target="_blank"
              rel="noopener noreferrer"
              data-interactive
              className="font-medium text-text underline decoration-border-mid underline-offset-[3px] transition-colors hover:text-gold hover:decoration-gold-dim"
            >
              LinkedIn
            </a>
            .
          </p>
          <div className="flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-1 text-[11px] tracking-[0.06em] text-text-mid">
                Kobe Thou · Product Management Club, UW-Madison
              </div>
              <div className="text-[11px] tracking-[0.06em] text-text-dim">Open to PM opportunities</div>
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
