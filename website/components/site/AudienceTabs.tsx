'use client'
import { useState } from 'react'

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
  image: string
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
    image: '/media/39abad_e8cf0bbf897744c3aed81e8db736a825.jpg',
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
    image: '/media/39abad_01a33a163a4442da85df600ffce391ca.jpg',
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
    image: '/media/39abad_3c596fa29a4a47d8825ee594e93653da.jpg',
  },
]

function List({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="font-bold text-navy">{label}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  )
}

export function AudienceTabs() {
  const [active, setActive] = useState(TABS[0].key)
  const tab = TABS.find((t) => t.key === active) ?? TABS[0]
  return (
    <div>
      <div role="tablist" aria-label="Who I work with" className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t.key} role="tab" type="button" aria-selected={t.key === active} onClick={() => setActive(t.key)}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${t.key === active ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-navy/30 hover:ring-navy'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-8 grid items-start gap-8 rounded-lg bg-white p-6 shadow-sm md:grid-cols-[1fr_320px] md:p-10">
        <div className="space-y-6">
          <h3 className="text-2xl font-extrabold text-navy">{tab.title}</h3>
          <p className="text-lg">{tab.lesson}</p>
          <List label={tab.seeLabel} items={tab.see} />
          <List label={tab.helpsLabel} items={tab.helps} />
          <List label={tab.inviteLabel} items={tab.invite} />
        </div>
        <img src={tab.image} alt="" className="aspect-[2/3] w-full rounded-lg object-cover" />
      </div>
    </div>
  )
}
