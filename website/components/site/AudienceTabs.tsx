'use client'
import { useState } from 'react'
import { Building2, CircleCheck, Eye, Handshake, TrendingUp, UserRound } from 'lucide-react'

type Tab = {
  key: string
  label: string
  title: string
  lesson: React.ReactNode
  seeLabel: string
  see: string[]
  helpsLabel: string
  helps: string[]
  inviteLabel: string
  invite: string[]
}

const TABS: Tab[] = [
  {
    key: 'founders', label: 'For Founders',
    title: 'For Founders Who Still Carry Every Critical Decision',
    lesson: <>I&apos;ve learned that founders don&apos;t hold on because they want control; they hold on because <strong>no one has shown them a safe way to let go</strong>.</>,
    seeLabel: 'What I consistently see:',
    see: ['Decisions quietly accumulating at the top', 'Capable leaders waiting for direction instead of acting', 'Growth slowing because ownership was never deliberately designed'],
    helpsLabel: 'What actually changes things:',
    helps: ['Clarifying which decisions must stay with the founder', 'Moving the rest down with clear ownership and accountability', 'Building leadership confidence so the business can operate without constant escalation'],
    inviteLabel: 'This is usually when founders invite me in:',
    invite: ['They know they need to step back', 'They don’t want to lose control of what they built'],
  },
  {
    key: 'ceos', label: 'For CEOs and Boards',
    title: 'For CEOs, Owners, and Boards Leading Systems They Didn’t Design',
    lesson: <>I&apos;ve learned that <strong>authority without alignment creates silent resistance</strong>.</>,
    seeLabel: 'What typically gets in the way:',
    see: ['Inherited structures with unclear accountability', 'Legacy roles that no longer match the business', 'Decision ownership fragmented across executives, boards, or regions'],
    helpsLabel: 'What restores momentum:',
    helps: ['Aligning authority, responsibility, and expectations at the top', 'Making decision ownership explicit so leaders can act with confidence', 'Reducing politics by removing ambiguity, not forcing compliance'],
    inviteLabel: 'This is when professional CEOs and boards invite me in:',
    invite: ['Results are expected', 'The system is working against them'],
  },
  {
    key: 'companies', label: 'For Companies',
    title: 'For Companies That Have Hit a Scaling Wall',
    lesson: <>I&apos;ve learned that when growth stalls, <strong>more effort is rarely the answer</strong>.</>,
    seeLabel: 'What the wall usually looks like:',
    see: ['Too many priorities and no clear focus', 'Leadership stretched thin across decisions that shouldn’t sit at the top', 'Execution slowing despite capable people'],
    helpsLabel: 'What actually helps:',
    helps: ['Fewer priorities, clearly owned', 'A leadership model that matches the company’s current size and complexity', 'Decision-making pushed to the right level so momentum returns'],
    inviteLabel: 'This is when leadership teams bring me in:',
    invite: ['Not to push harder', 'But to reset how the organization leads and decides'],
  },
]

const ICONS = { founders: UserRound, ceos: Building2, companies: TrendingUp } as const

function Column({ icon: Icon, label, items, tone }: {
  icon: React.ComponentType<{ className?: string }>; label: string; items: string[]; tone: 'muted' | 'navy' | 'gold'
}) {
  const box = tone === 'navy' ? 'bg-navy text-white' : tone === 'gold' ? 'bg-gold/15 text-ink ring-1 ring-gold/50' : 'bg-cream text-ink'
  const head = tone === 'navy' ? 'text-gold' : 'text-navy'
  const dot = tone === 'navy' ? 'bg-gold' : 'bg-navy'
  return (
    <div className={`flex flex-col rounded-xl p-6 ${box}`}>
      <div className="flex items-center gap-3">
        <Icon className={`h-5 w-5 shrink-0 ${head}`} />
        <p className={`text-sm font-extrabold uppercase tracking-wide ${head}`}>{label.replace(/:$/, '')}</p>
      </div>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} aria-hidden />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function AudienceTabs() {
  const [active, setActive] = useState(TABS[0].key)
  const tab = TABS.find((t) => t.key === active) ?? TABS[0]
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line">
      {/* Tabs: a segmented bar attached to the panel */}
      <div role="tablist" aria-label="Who I work with" className="grid grid-cols-3 border-b border-line">
        {TABS.map((t) => {
          const Icon = ICONS[t.key as keyof typeof ICONS]
          const on = t.key === active
          return (
            <button key={t.key} role="tab" type="button" aria-selected={on} onClick={() => setActive(t.key)}
              className={`relative flex flex-col items-center justify-center gap-2 px-2 py-4 text-center text-xs font-bold transition sm:flex-row sm:text-[15px] ${
                on ? 'bg-white text-navy' : 'bg-cream/60 text-gray hover:bg-cream hover:text-navy'}`}>
              <Icon className={`h-5 w-5 ${on ? 'text-gold-deep' : ''}`} />
              {t.label}
              <span className={`absolute inset-x-0 bottom-0 h-1 ${on ? 'bg-gold' : 'bg-transparent'}`} aria-hidden />
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="p-6 md:p-10">
        <h3 className="text-2xl font-extrabold text-navy md:text-3xl">{tab.title}</h3>
        <p className="mt-5 border-l-4 border-gold pl-5 text-lg italic leading-relaxed md:text-xl">{tab.lesson}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Column icon={Eye} label={tab.seeLabel} items={tab.see} tone="muted" />
          <Column icon={CircleCheck} label={tab.helpsLabel} items={tab.helps} tone="gold" />
          <Column icon={Handshake} label={tab.inviteLabel} items={tab.invite} tone="navy" />
        </div>
      </div>
    </div>
  )
}
