'use client'
import { CONTACT_TOPICS } from '@/lib/forms/validate'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Compass, Landmark, Mic } from 'lucide-react'
import { ContactForm } from './ContactForm'
import type { ContactTopic } from '@/lib/forms/validate'

const WAYS: { topic: ContactTopic; icon: typeof Mic; title: string; text: string; cta: string }[] = [
  { topic: 'speaking', icon: Mic, title: 'Speaking', cta: 'Invite Rich to speak',
    text: 'I speak on leadership, entrepreneurship, breaking through stereotypes, and the lessons I’ve learned from building and advising businesses. Let’s talk about your audience and how I can bring value to your event.' },
  { topic: 'coaching', icon: Compass, title: 'Coaching', cta: 'Ask about coaching',
    text: 'Whether you’re a founder, executive, or emerging leader, I offer coaching that’s grounded in 30+ years of experience. Together, we’ll clarify your goals, tackle challenges, and develop a path forward that aligns with how you want to lead and grow.' },
  { topic: 'board', icon: Landmark, title: 'Board Positions', cta: 'Discuss a board role',
    text: 'I bring a strategic mindset, governance experience, and a deep understanding of business growth to the boardroom. Let’s explore how I can support your organization as a Non-Executive Director or Advisory Board Member.' },
]

/** The "Ways to work with me" cards and the form share one choice: picking a card selects that topic in the form. */
export function ContactExperience() {
  const [topic, setTopic] = useState<ContactTopic | null>(null)
  const formRef = useRef<HTMLDivElement>(null)

  // Links like /contact?topic=speaking (e.g. "Invite Rich to Speak") arrive with that topic already chosen.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('topic')
    if (t && (CONTACT_TOPICS as readonly string[]).includes(t)) setTopic(t as ContactTopic) // eslint-disable-line react-hooks/set-state-in-effect
  }, [])

  const choose = (t: ContactTopic) => {
    setTopic(t)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
            <span className="h-px w-10 bg-gold" aria-hidden />Ways to work with me<span className="h-px w-10 bg-gold" aria-hidden />
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">How can I help?</h2>
          <p className="mt-3 text-gray">Choose one to get started — it’ll be selected in the form below.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WAYS.map(({ topic: t, icon: Icon, title, text, cta }) => {
            const on = topic === t
            return (
              <button key={t} type="button" onClick={() => choose(t)} aria-pressed={on}
                className={`group relative flex flex-col overflow-hidden rounded-2xl p-7 text-left md:min-h-[27rem] transition duration-300 hover:-translate-y-1.5 ${
                  on ? 'bg-navy text-white shadow-2xl ring-2 ring-gold' : 'bg-white shadow-md ring-1 ring-line hover:shadow-xl'}`}>
                <span className={`absolute inset-x-0 top-0 h-1 bg-gold transition-transform duration-300 ${on ? 'scale-x-100' : 'origin-left scale-x-0 group-hover:scale-x-100'}`} aria-hidden />
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl transition ${on ? 'bg-gold text-navy' : 'bg-cream text-navy group-hover:bg-gold'}`}>
                  <Icon className="h-7 w-7" aria-hidden />
                </span>
                {/* Title sits at the bottom; on hover (or when chosen) the description slides open above the link.
                    Touch screens have no hover, so there the text is always shown. */}
                <h3 className={`mt-auto pt-6 text-xl font-extrabold ${on ? 'text-white' : 'text-navy'}`}>{title}</h3>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${on
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[1fr] opacity-100 [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100'}`}>
                  <p className={`overflow-hidden text-[15px] leading-relaxed ${on ? 'text-white/85' : 'text-ink/80'}`}><span className="block pt-3">{text}</span></p>
                </div>
                {!on && <span className="mt-2 hidden text-xs font-semibold uppercase tracking-[0.18em] text-gray transition-opacity duration-300 group-hover:opacity-0 [@media(hover:hover)]:block">Hover to read more</span>}
                <span className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${on ? 'text-gold' : 'text-navy'}`}>
                  {on ? 'Selected ✓' : cta}
                  {!on && <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section id="form" className="scroll-mt-24 bg-cream">
        <div ref={formRef} className="mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
              <span className="h-px w-10 bg-gold" aria-hidden />Anything else?
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Let’s start the conversation</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              Have something else in mind? Whether it&apos;s collaboration, advisory work, or a project you want to explore, I’m always open to
              meaningful conversations.
            </p>
            <p className="mt-4 text-lg font-semibold text-navy">Reach out and let’s see how we can make it happen.</p>
            <ol className="mt-8 space-y-4">
              {['Pick what you’d like to talk about', 'Share a little about your situation', 'Rich gets back to you'].map((x, i) => (
                <li key={x} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-gold">{i + 1}</span>
                  <span className="font-semibold text-navy">{x}</span>
                </li>
              ))}
            </ol>
          </div>
          <ContactForm topic={topic} onTopicChange={setTopic} />
        </div>
      </section>
    </>
  )
}
