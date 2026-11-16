'use client'
import { useFormSubmit } from './useFormSubmit'

export function NewsletterForm() {
  const { status, onSubmit } = useFormSubmit('/api/newsletter', (fd) => ({
    email: fd.get('email'),
    consent: fd.get('consent') === 'on',
  }))

  if (status.kind === 'sent') return <p role="status" className="font-semibold text-gold">Thanks for subscribing!</p>

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <label className="block">
        <span className="mb-1 block text-sm">Email *</span>
        <input name="email" type="email" required autoComplete="email"
          className="h-12 w-full rounded-md border border-white/30 bg-white/10 px-3 text-white outline-none placeholder:text-white/50 focus:border-gold" />
      </label>
      <label className="flex items-start gap-2 text-sm">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-[#f4d462]" />
        <span>Yes, subscribe me to your newsletter *</span>
      </label>
      {status.kind === 'error' && <p role="alert" className="text-sm text-gold">{status.message}</p>}
      <button type="submit" disabled={status.kind === 'sending'}
        className="h-11 rounded-md bg-gold px-6 text-sm font-bold tracking-wide text-navy hover:bg-gold-deep disabled:opacity-60">
        {status.kind === 'sending' ? 'SENDING…' : 'SUBMIT'}
      </button>
    </form>
  )
}
