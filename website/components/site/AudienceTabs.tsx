'use client'
import { useState } from 'react'
import { ArrowRight, Building2, Check, TrendingUp, UserRound } from 'lucide-react'

type Tab = {
  key: string
  label: string
  title: string
  lesson: React.ReactNode
  pattern: string[]
  shift: string[]
  invite: string
}

// Short versions of Rich's original wording: one lesson, three signs, three fixes, one line on when to call.
const TABS: Tab[] = [
  {
    key: 'founders', label: 'Founders',
    title: 'Founders carrying every decision',
    lesson: <>Founders don&apos;t hold on for control. <strong>No one has shown them a safe way to let go.</strong></>,
    pattern: ['Decisions pile up at the top', 'Capable leaders wait for direction', 'Growth slows'],
    shift: ['Keep only the decisions that matter', 'Hand off the rest with clear ownership', 'Build leaders who act'],
    invite: 'you need to step back without losing what you built.',
  },
  {
    key: 'ceos', label: 'CEOs & Boards',
    title: 'CEOs and boards leading inherited systems',
    lesson: <><strong>Authority without alignment</strong> creates silent resistance.</>,
    pattern: ['Unclear accountability', 'Roles that no longer fit', 'Decisions split across leaders'],
    shift: ['Align authority and expectations', 'Make decision ownership explicit', 'Less ambiguity, less politics'],
    invite: 'results are expected, but the system works against you.',
  },
  {
    key: 'companies', label: 'Companies',
    title: 'Companies at a scaling wall',
    lesson: <>When growth stalls, <strong>more effort is rarely the answer.</strong></>,
    pattern: ['Too many priorities', 'Leaders stretched thin', 'Execution slowing'],
    shift: ['Fewer priorities, clearly owned', 'A leadership model that fits your size', 'Decisions made at the right level'],
    invite: 'you need to reset how the company leads, not push harder.',
  },
]

const ICONS = { founders: UserRound, ceos: Building2, companies: TrendingUp } as const

export function AudienceTabs() {
  const [active, setActive] = useState(TABS[0].key)
  const tab = TABS.find((t) => t.key === active) ?? TABS[0]
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line">
      <div role="tablist" aria-label="Who I work with" className="grid grid-cols-3 border-b border-line">
        {TABS.map((t) => {
          const Icon = ICONS[t.key as keyof typeof ICONS]
          const on = t.key === active
          return (
            <button key={t.key} role="tab" type="button" aria-selected={on} onClick={() => setActive(t.key)}
              className={`relative flex flex-col items-center justify-center gap-2 px-2 py-3 text-center text-xs font-bold transition sm:flex-row sm:text-sm ${
                on ? 'bg-white text-navy' : 'bg-cream/60 text-gray hover:bg-cream hover:text-navy'}`}>
              <Icon className={`h-5 w-5 ${on ? 'text-gold-deep' : ''}`} />
              {t.label}
              <span className={`absolute inset-x-0 bottom-0 h-1 ${on ? 'bg-gold' : 'bg-transparent'}`} aria-hidden />
            </button>
          )
        })}
      </div>

      {/* key restarts the fade each time a tab is picked */}
      <div key={tab.key} role="tabpanel" className="p-5 motion-safe:animate-[hero-rise_.45s_cubic-bezier(.2,.7,.2,1)_both] md:p-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:gap-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-dark">{tab.title}</p>
            <p className="mt-3 font-serif text-2xl italic leading-snug text-navy md:text-[28px] [&_strong]:font-semibold [&_strong]:text-gold-dark">{tab.lesson}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:border-l md:border-line md:pl-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray">The pattern</p>
              <ul className="mt-3 space-y-2.5">
                {tab.pattern.map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm leading-snug text-ink/70">
                    <span className="mt-[7px] h-[2px] w-3 shrink-0 bg-gray/60" aria-hidden />{x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy">The shift</p>
              <ul className="mt-3 space-y-2.5">
                {tab.shift.map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm font-semibold leading-snug text-navy">
                    <Check className="mt-px h-4 w-4 shrink-0 text-gold-deep" aria-hidden />{x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-6 flex items-start gap-3 rounded-xl bg-navy px-5 py-3.5 text-sm text-white md:items-center">
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-gold md:mt-0" aria-hidden />
          <span><strong className="text-gold">Bring me in when</strong> {tab.invite}</span>
        </p>
      </div>
    </div>
  )
}
