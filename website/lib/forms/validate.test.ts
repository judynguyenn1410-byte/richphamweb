import { describe, it, expect } from 'vitest'
import { validateContact, validateNewsletter } from './validate'

describe('validateContact', () => {
  const good = { full_name: ' Ann Lee ', company: 'Acme', email: 'ann@acme.com', message: ' Hello ' }
  it('accepts and trims a complete enquiry', () => {
    expect(validateContact(good)).toEqual({ ok: true, value: { full_name: 'Ann Lee', company: 'Acme', email: 'ann@acme.com', message: 'Hello' } })
  })
  it.each(['full_name', 'company', 'email', 'message'])('rejects a missing %s', (k) => {
    expect(validateContact({ ...good, [k]: '' }).ok).toBe(false)
  })
  it('rejects a bad email', () => {
    expect(validateContact({ ...good, email: 'nope' }).ok).toBe(false)
  })
  it('handles a non-object body', () => {
    expect(validateContact(undefined).ok).toBe(false)
  })
})

describe('validateNewsletter', () => {
  it('accepts a consented email and lower-cases it', () => {
    expect(validateNewsletter({ email: 'A@B.CO', consent: true })).toEqual({ ok: true, value: { email: 'a@b.co' } })
  })
  it('requires consent', () => {
    expect(validateNewsletter({ email: 'a@b.co' }).ok).toBe(false)
  })
  it('rejects a bad email', () => {
    expect(validateNewsletter({ email: 'x', consent: true }).ok).toBe(false)
  })
})
