export type PmcChip = {
  label: string
  bg: string
  color: string
  border: string
}


export const PMC_VITALS: { label: string; val: string }[] = [
  { label: 'My Role', val: 'Founder & President' },
  { label: 'Timeline', val: 'Fall 2025 – Present' },
  { label: 'Key Partnership', val: 'CODAWorx (SaaS)' },
  { label: 'Members Reached', val: '40+ engaged' },
]

export const PMC_GAPS = [
  {
    title: 'No Structured Learning',
    body: 'Students had no frameworks, no vocab, and no practice with the core PM frameworks. UW-Madison had no dedicated space for students to learn product management, and everyone was starting from zero, alone.',
  },
  {
    title: 'No Industry Access',
    body: 'No pipeline to actual PMs or product companies existed. Students could not get feedback on their thinking or see what real PM work looked like.',
  },
  {
    title: 'No Portfolio-Building',
    body: 'Unlike consulting clubs with case comps or engineering orgs with hackathons, aspiring PMs had no structured way to build something they could point to.',
  },
] as const

export const PMC_INSIGHTS = [
  {
    n: '1',
    title: 'Students needed reps, not lectures',
    body: 'Talking about PM frameworks in a passive setting would not move the needle. Students needed hands-on experience doing the actual work — diagnosing problems, writing specs, presenting solutions — to build real confidence and portfolio artifacts.',
  },
  {
    n: '2',
    title: 'Industry partnerships were the differentiator',
    body: 'Any club can run workshops. The thing that would set PMC apart was a real company, a real problem, and real stakes. That meant I needed to build an industry relationship before the club had any credibility.',
  },
  {
    n: '3',
    title: "The bar for 'engaged' had to be high",
    body: "A lot of campus clubs inflate membership numbers with sign-up lists. I defined success as active participation. Showing up to workshops, doing the work, and completing the competition is a win.",
  },
] as const

/** Semester 1 retrospective — sidebar + event timeline (edit dates/copy to match your term). */
export const PMC_SEMESTER1_NUMBERS: string[] = [
  '160 interest form signups',
  '30 students at the first event',
  '~50% drop after each session',
  '5 consistent by late semester',]

export const PMC_SEMESTER1_BRIGHT_SPOTS: string[] = [
  'Round Table Talk — Richard Lee and Sebastian Norback attended; pod format worked well',
  'TPM Club collab — strong turnout, willing to work together again',
  'December speaker event — Peter Commons, Alan Stoffer, and Logan Romberger confirmed',
  'Curriculum nights got tighter each time — by November we had the format down',
]

export const PMC_SEMESTER1_EVENTS = [
  {
    when: 'SEP 17',
    title: 'First Event — Info Session & Social',
    body: 'About 30 members showed up; we collected 11 board applications. Strong energy out of the gate, but the hard part was turning that into repeat attendance.',
  },
  {
    when: 'SEP 24',
    title: 'Curriculum Night — Agile & Scrum',
    body: 'Roughly a 50% drop from week one. Prompts needed to be tighter and more concrete; passive explanation was not enough to pull people back.',
  },
  {
    when: 'OCT 6',
    title: 'General Member Meeting',
    body: 'Turnout suffered from weak marketing on Flare and Instagram. The lesson is that distribution has to match the ambition of the programming.',
  },
  {
    when: 'OCT 13',
    title: 'Rount Table Talk with Richard Lee and Sebastian Norback',
    body: 'Pod format landed well. Members got real facetime with industry professionals.',
  },
  {
    when: 'OCT 29',
    title: 'TPM Club Collaboration',
    body: 'Paired members with Graduate students for LinkedIn profile swaps and feedback. High signal, high energy.',
  },
  {
    when: 'NOV 5 & 10',
    title: 'Curriculum Nights',
    body: 'By this point the format was dialed in. Pacing, exercises, and expectations were finally consistent.',
  },
  {
    when: 'DEC 3',
    title: 'Speaker Event',
    body: 'Peter Commons, Alan Stoffer, Logan Romberger. Strong close to the semester. Faculty and alumni with real PM backgrounds gave students credible perspectives on the field.',
  },
] as const

export const PMC_SEMESTER1_HONEST_READ = {
  eyebrow: 'The Honest Read on Semester 1',
  quote:
    "The events that worked had structure, a clear purpose, and someone in the room who made it feel worth being there. The events that didn't were either too passive, too vague, or didn't have enough marketing behind them. We were learning that in real time, which is the only way to learn it.",
} as const

/** Fall 2024 (Semester 1) vs pivot semester — used in the “What Changed” comparison table. */
export const PMC_WHAT_CHANGED = [
  {
    title: 'Membership model',
    sub: 'How students join',
    spring:
      'Application-based membership: students apply with clear expectations up front, and competition teams are tied to participation so the cohort stays committed without copying consulting-club exclusivity.',
    fall:
      'Open sign-up from tabling and interest forms: low friction, but no structured filter for who would stay engaged through the semester.',
  },
  {
    title: 'Learning format',
    sub: 'How we teach PM',
    spring:
      'A three-workshop series leading into a flagship case competition. Active deliverables and reps each week, not slide-only nights.',
    fall:
      'Passive curriculum nights on frameworks and vocabulary; little hands-on output and no single event that built toward a deliverable.',
  },
  {
    title: 'Industry involvement',
    sub: 'Role of the company',
    spring:
      'CODAWorx as partner: real product context, workshops co-designed with their team, live judging, and an internship prize so the stakes were concrete.',
    fall:
      'No standing company partner. Internally-run programming and one-off speakers, without a single sponsor narrative through the term.',
  },
  {
    title: 'Recruitment',
    sub: 'How we marketed it',
    spring:
      'Mass emails to targeted lists plus consistent social promotion (Flare, Instagram) mapped to specific events, deadlines, and the competition arc.',
    fall:
      'General announcements and tabling; reach was uneven, and distribution did not always match the ambition of each night.',
  },
] as const

/** Real materials from the Spring ’26 CODAWorx arc — served from /public/pmc. */
export const PMC_ARTIFACTS = [
  {
    kind: 'Workshop deck',
    title: 'CODAWorx case comp — Workshop #1',
    description:
      'Session one of the workshop series: how we framed the competition, expectations, and hands-on PM practice for members.',
    href: '/pmc/pmc-codaworx-workshop-1.pdf',
  },
  {
    kind: 'Workshop deck',
    title: 'CODAWorx case comp — Workshop #2',
    description:
      'Follow-on workshop materials building toward team deliverables and the final presentation format.',
    href: '/pmc/pmc-codaworx-workshop-2.pdf',
  },
  {
    kind: 'Planning doc',
    title: 'Spring ’26 case competition — master plan',
    description:
      'End-to-end plan for the competition: milestones, roles, partner touchpoints, and how workshops fed the finale.',
    href: '/pmc/pmc-spring-26-case-comp-master-plan.pdf',
  },
] as const

export const PMC_RESULTS_INTRO =
  'The second model held. Retention stopped being a problem when there was a real deliverable and a deadline. Judges from CODAWorx were genuinely impressed, not just politely encouraging.'

export const PMC_RESULTS_STRIP: { num: string; label: string }[] = [
  { num: '110', label: 'Applications received\nfor 50 spots' },
  { num: '35', label: 'Consistent attendees across\nall 3 workshops' },
  { num: '42', label: 'Members participating in\nthe case competition' },
  { num: '1', label: 'Industry partner with real\ninternship at stake' },
]

export const PMC_GOALS_TABLE: {
  goal: string
  target: string
  outcome: string
  status: 'good' | 'upcoming'
  label: string
}[] = [
  {
    goal: 'Application cohort',
    target: '50 members',
    outcome: '110 apps → 50 accepted',
    status: 'good',
    label: '✓ Exceeded',
  },
  {
    goal: 'Consistent attendance',
    target: 'Hold retention',
    outcome: '~35/session + remote members',
    status: 'good',
    label: '✓ Exceeded',
  },
  {
    goal: 'Case comp participation',
    target: '30+ competing',
    outcome: '42 active participants',
    status: 'good',
    label: '✓ Exceeded',
  },
  {
    goal: 'Real industry partner',
    target: '1 with stakes',
    outcome: 'CODAWorx + internship prize',
    status: 'good',
    label: '✓ Met',
  },
  {
    goal: 'Judge quality of presentations',
    target: 'Strong feedback',
    outcome: 'Judges genuinely impressed',
    status: 'good',
    label: '✓ Met',
  },
  {
    goal: 'Portfolio event + Year 2 plan',
    target: 'Post-comp',
    outcome: 'Planning in progress',
    status: 'upcoming',
    label: '↻ Upcoming',
  },
]

export const PMC_RESULTS_CALLOUT = {
  eyebrow: 'On the presentation quality',
  quote:
    "Not every team landed on the right solution. Some missed the mark on what problem they were actually solving, but almost every team demonstrated real PM reasoning: articulating tradeoffs, defending prioritization decisions, framing thinking in terms of user value. The judges noticed. That's the skill. The specific answer matters less than how you got there.",
} as const

export const PMC_REFLECTIONS_INTRO =
  'The hardest lessons were not theoretical. They showed up as empty seats, quiet inboxes, and judges who had seen a hundred student pitches before ours.'

export const PMC_REFLECTIONS: { type: 'learned' | 'diff'; label: string; text: string }[] = [
  {
    type: 'learned',
    label: 'What I Learned',
    text: "The 'real stakes' frame was everything. Students engaged at a completely different level when the competition had the possibility of real impact. Students want to be able to see the impact they can have, and the competition provided that opportunity.",
  },
  {
    type: 'learned',
    label: 'What I Learned',
    text: 'Building the exec board before opening membership was one of the best structural calls I made. Having an 8-person team who owned specific areas meant the club did not depend entirely on my bandwidth.',
  },
  {
    type: 'diff',
    label: "What I'd Do Differently",
    text: "I would define 'engagement' more precisely from day one. Attendance tracking, workshop completion rates, competition submission counts are all important metrics to track. I knew engagement was strong, but I did not instrument it well enough to have meaningful data.",
  },
  {
    type: 'diff',
    label: "What I'd Do Differently",
    text: 'I would start industry partnership outreach earlier, ideally the spring before the founding semester. Securing CODAWorx took longer than expected and created a time crunch for workshop design. Earlier runway = better quality.',
  },
]

export const PMC_REFLECTIONS_WHAT_NEXT = {
  title: 'What Comes Next',
  p1:
    'The case competition format is now documented end-to-end. The next board can rerun a case competition   without reverse-engineering how we got here. Year 2 is about repeatability and widening the industry pipeline beyond a single company.',
  p2BeforeClubHub: 'Building PMC also directly shaped ',
  p2AfterClubHub:
    ', a Firebase-backed web app I started to solve the club-management problems I hit as president. Running the org gave me the user research before I wrote a single line of code.',
} as const
