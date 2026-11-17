'use client'
import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { useFormSubmit } from './useFormSubmit'
import type { ContactTopic } from '@/lib/forms/validate'

export const TOPIC_LABELS: Record<ContactTopic, string> = {
  speaking: 'Speaking',
  coaching: 'Coaching',
  board: 'Board position',
  media: 'Media / press',
  other: 'Something else',
}

const field =
  'peer h-14 w-full rounded-xl border border-line bg-white px-4 pt-5 text-ink outline-none transition focus:border-navy focus:ring-4 focus:ring-gold/25'
const floatLabel =
  'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray transition-all peer-focus:top-4 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-navy peer-[:not(:placeholder-shown)]:top-4 peer-[:not(:placeholder-shown)]:text-xs'

function Field({ name, label, type = 'text', autoComplete, max }: { name: string; label: string; type?: string; autoComplete?: string; max: number }) {
  return (
    <label className="relative block">
      <input name={name} type={type} required maxLength={max} autoComplete={autoComplete} placeholder=" " className={field} />
      <span className={floatLabel}>{label} *</span>
    </label>
  )
}

export function ContactForm({ topic, onTopicChange }: { topic: ContactTopic | null; onTopicChange: (t: ContactTopic) => void }) {
  const [chars, setChars] = useState(0)
  const { status, setStatus, onSubmit } = useFormSubmit('/api/contact', (fd) => ({ ...Object.fromEntries(fd), topic }))

  if (status.kind === 'sent') {
    return (
      <div role="status" className="flex flex-col items-center rounded-2xl bg-white p-10 text-center shadow-xl ring-1 ring-line">
        <CheckCircle2 className="h-16 w-16 text-green-600 motion-safe:animate-[pop_.5s_ease-out]" aria-hidden />
        <p className="mt-4 text-2xl font-extrabold text-navy">Thanks for reaching out.</p>
        <p className="mt-2 text-gray">Your message has been sent. Rich will be in touch soon.</p>
        <button type="button" onClick={() => { setStatus({ kind: 'idle' }); setChars(0) }}
          className="mt-6 rounded-full border border-navy px-5 py-2 text-sm font-bold text-navy hover:bg-navy hover:text-white">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-xl ring-1 ring-line md:p-8" noValidate>
      <fieldset>
        <legend className="text-sm font-bold text-navy">What would you like to talk about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(TOPIC_LABELS) as ContactTopic[]).map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => onTopicChange(t)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                topic === t ? 'bg-navy text-white shadow-md' : 'bg-cream text-navy ring-1 ring-gold/40 hover:ring-navy'}`}>
              {TOPIC_LABELS[t]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="full_name" label="Full name" autoComplete="name" max={200} />
        <Field name="company" label="Company name" autoComplete="organization" max={200} />
      </div>
      <Field name="email" label="Email" type="email" autoComplete="email" max={320} />

      <label className="relative block">
        <textarea name="message" required maxLength={5000} rows={5} placeholder=" " onChange={(e) => setChars(e.target.value.length)}
          className="peer w-full rounded-xl border border-line bg-white px-4 pb-3 pt-7 text-ink outline-none transition focus:border-navy focus:ring-4 focus:ring-gold/25" />
        <span className="pointer-events-none absolute left-4 top-5 text-gray transition-all peer-focus:top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-navy peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-xs">
          Message *
        </span>
        <span className="absolute bottom-3 right-4 text-xs text-gray">{chars}/5000</span>
      </label>

      {status.kind === 'error' && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-error">{status.message}</p>}

      <button type="submit" disabled={status.kind === 'sending'}
        className="group inline-flex h-12 items-center gap-2 rounded-full bg-navy px-8 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-navy-deep disabled:opacity-60">
        {status.kind === 'sending' ? 'Sending…' : 'Send message'}
        <Send className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
      </button>
    </form>
  )
}
