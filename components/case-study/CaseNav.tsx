import Link from 'next/link'

const LINKS = [
  { href: '#cs-context', label: 'Context' },
  { href: '#cs-problem', label: 'Problem' },
  { href: '#cs-semester-1', label: 'Semester 1' },
  { href: '#cs-approach', label: 'What Changed' },
  { href: '#cs-results', label: 'Results' },
  { href: '#cs-reflections', label: 'Reflections' },
] as const

export function CaseNav() {
  return (
    <nav className="sticky top-[3px] z-[100] border-b border-border bg-bg/95 backdrop-blur-md">
      <div className="mx-auto flex w-full min-w-0 max-w-content flex-col gap-3 px-[var(--gutter)] py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-3.5">
        <Link
          href="/"
          data-interactive
          className="group inline-flex shrink-0 items-center gap-2.5 border-0 bg-transparent p-0 text-[10px] font-medium uppercase tracking-[0.18em] text-text-dim no-underline outline-none transition-colors hover:text-gold"
        >
          <span className="text-sm transition-transform duration-200 group-hover:-translate-x-1">←</span>
          Kobe&apos;s Portfolio
        </Link>
        <div className="flex min-w-0 flex-wrap gap-x-4 gap-y-2 sm:justify-end sm:gap-x-5">
          {LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              data-interactive
              className="text-[10px] font-medium uppercase tracking-[0.12em] text-text-dim no-underline transition-colors hover:text-text"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
