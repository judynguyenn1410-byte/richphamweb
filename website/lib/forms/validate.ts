// lib/forms/validate.ts — server-side checks for the contact and newsletter forms
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export type Result<T> = { ok: true; value: T } | { ok: false; error: string }

export const CONTACT_TOPICS = ['speaking', 'coaching', 'board', 'media', 'other'] as const
export type ContactTopic = (typeof CONTACT_TOPICS)[number]

export const TOPIC_LABELS: Record<ContactTopic, string> = {
  speaking: 'Speaking',
  coaching: 'Coaching',
  board: 'Board position',
  media: 'Media / press',
  other: 'Something else',
}

export type ContactInput = { full_name: string; company: string; email: string; message: string; topic: ContactTopic | null }

export function validateContact(body: unknown): Result<ContactInput> {
  const b = (body ?? {}) as Record<string, unknown>
  const full_name = str(b.full_name)
  const company = str(b.company)
  const email = str(b.email)
  const message = str(b.message)
  const rawTopic = str(b.topic)
  const topic = (CONTACT_TOPICS as readonly string[]).includes(rawTopic) ? (rawTopic as ContactTopic) : null
  if (!full_name || full_name.length > 200) return { ok: false, error: 'Please enter your full name.' }
  if (!company || company.length > 200) return { ok: false, error: 'Please enter your company name.' }
  if (!EMAIL_RE.test(email) || email.length > 320) return { ok: false, error: 'Please enter a valid email address.' }
  if (!message || message.length > 5000) return { ok: false, error: 'Please write a message (up to 5,000 characters).' }
  return { ok: true, value: { full_name, company, email, message, topic } }
}

export type NewsletterInput = { email: string }

export function validateNewsletter(body: unknown): Result<NewsletterInput> {
  const b = (body ?? {}) as Record<string, unknown>
  const email = str(b.email).toLowerCase()
  if (!EMAIL_RE.test(email) || email.length > 320) return { ok: false, error: 'Please enter a valid email address.' }
  if (b.consent !== true && b.consent !== 'on' && b.consent !== 'true')
    return { ok: false, error: 'Please tick the box to confirm you want the newsletter.' }
  return { ok: true, value: { email } }
}
