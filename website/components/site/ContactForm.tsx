'use client'
import { useFormSubmit } from './useFormSubmit'

const field = 'h-12 w-full rounded-md border border-line bg-white px-3 text-ink outline-none focus:border-2 focus:border-navy'

export function ContactForm() {
  const { status, setStatus, onSubmit } = useFormSubmit('/api/contact', (fd) => Object.fromEntries(fd))

  if (status.kind === 'sent') {
    return (
      <div role="status" className="rounded-lg bg-white p-6 shadow-sm">
        <p className="text-lg font-bold text-navy">Thanks for reaching out.</p>
        <p className="mt-2 text-gray">Your message has been sent. Rich will be in touch soon.</p>
        <button type="button" onClick={() => setStatus({ kind: 'idle' })} className="mt-4 text-navy underline">Send another message</button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-lg bg-white p-6 shadow-sm" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="mb-1 block text-sm font-semibold">Full name *</span>
          <input name="full_name" required maxLength={200} autoComplete="name" className={field} /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Company name *</span>
          <input name="company" required maxLength={200} autoComplete="organization" className={field} /></label>
      </div>
      <label className="block"><span className="mb-1 block text-sm font-semibold">Email *</span>
        <input name="email" type="email" required maxLength={320} autoComplete="email" className={field} /></label>
      <label className="block"><span className="mb-1 block text-sm font-semibold">Message *</span>
        <textarea name="message" required maxLength={5000} rows={5}
          className="w-full rounded-md border border-line bg-white p-3 text-ink outline-none focus:border-2 focus:border-navy" /></label>
      {status.kind === 'error' && <p role="alert" className="text-sm text-error">{status.message}</p>}
      <button type="submit" disabled={status.kind === 'sending'}
        className="h-12 rounded-full bg-navy px-8 font-bold text-white hover:bg-navy-deep disabled:opacity-60">
        {status.kind === 'sending' ? 'Sending…' : 'Submit'}
      </button>
    </form>
  )
}
