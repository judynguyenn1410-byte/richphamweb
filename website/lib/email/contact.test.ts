import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  escapeHtml,
  buildContactEmailHtml,
  buildContactEmailText,
  sendContactNotification,
} from './contact'

const sendMock = vi.fn()
vi.mock('resend', () => {
  return {
    Resend: class {
      emails = {
        send: sendMock,
      }
    },
  }
})

describe('escapeHtml', () => {
  it('escapes &, <, >, ", and single quotes', () => {
    expect(escapeHtml('<script>alert("hello & bye")</script>\'')).toBe(
      '&lt;script&gt;alert(&quot;hello &amp; bye&quot;)&lt;/script&gt;&#039;'
    )
  })
})

describe('buildContactEmailHtml and buildContactEmailText', () => {
  const payload = {
    full_name: 'John Doe <CEO>',
    company: 'Acme & Sons',
    email: 'john@example.com',
    message: 'Hello\nWorld',
    topic: 'speaking' as const,
  }

  it('generates HTML with escaped characters and topic label', () => {
    const html = buildContactEmailHtml(payload)
    expect(html).toContain('John Doe &lt;CEO&gt;')
    expect(html).toContain('Acme &amp; Sons')
    expect(html).toContain('john@example.com')
    expect(html).toContain('Speaking')
    expect(html).toContain('Hello<br />World')
  })

  it('generates text with line breaks preserved', () => {
    const text = buildContactEmailText(payload)
    expect(text).toContain('Name: John Doe <CEO>')
    expect(text).toContain('Speaking')
    expect(text).toContain('Hello\nWorld')
  })
})

describe('sendContactNotification', () => {
  const originalEnv = process.env

  beforeEach(() => {
    vi.clearAllMocks()
    process.env = { ...originalEnv }
  })

  afterEach(() => {
    process.env = originalEnv
  })

  const payload = {
    full_name: 'Jane Smith',
    company: 'Tech Corp',
    email: 'jane@techcorp.com',
    message: 'We want you to speak at our summit.',
    topic: 'speaking' as const,
  }

  it('returns ok: false when RESEND_API_KEY is not set', async () => {
    delete process.env.RESEND_API_KEY
    const res = await sendContactNotification(payload)
    expect(res.ok).toBe(false)
    if (!res.ok) {
      expect(res.error).toContain('RESEND_API_KEY is not configured')
    }
    expect(sendMock).not.toHaveBeenCalled()
  })

  it('sends email via Resend when RESEND_API_KEY is provided', async () => {
    process.env.RESEND_API_KEY = 're_test_123'
    process.env.CONTACT_TO_EMAIL = 'recipient@test.com'
    process.env.CONTACT_FROM_EMAIL = 'Sender <sender@test.com>'

    sendMock.mockResolvedValueOnce({
      data: { id: 'msg_123' },
      error: null,
    })

    const res = await sendContactNotification(payload)
    expect(res.ok).toBe(true)
    if (res.ok) {
      expect(res.id).toBe('msg_123')
    }

    expect(sendMock).toHaveBeenCalledWith(
      expect.objectContaining({
        from: 'Sender <sender@test.com>',
        to: ['recipient@test.com'],
        replyTo: 'jane@techcorp.com',
        subject: '[Contact Form] Jane Smith (Tech Corp) - Speaking',
      })
    )
  })

  it('handles Resend API error cleanly', async () => {
    process.env.RESEND_API_KEY = 're_test_123'
    sendMock.mockResolvedValueOnce({
      data: null,
      error: { message: 'Domain not verified' },
    })

    const res = await sendContactNotification(payload)
    expect(res.ok).toBe(false)
    if (!res.ok) {
      expect(res.error).toBe('Domain not verified')
    }
  })
})

import { summaryLine, formatReceived } from './contact'

describe('every saved field in the email', () => {
  const rec = { full_name: 'Ann Lee', company: 'Acme', email: 'ann@acme.com', message: 'Hello', topic: 'speaking' as const,
    id: '11111111-2222-3333-4444-555555555555', created_at: '2026-11-24T07:05:00.000Z' }
  it('opens with a one-line summary', () => {
    expect(summaryLine(rec)).toBe('Ann Lee from Acme wrote about Speaking.')
  })
  it('shows the received time in Vietnam time', () => {
    expect(formatReceived(rec.created_at)).toContain('14:05')
  })
  it('includes name, company, email, topic, message and time', async () => {
    const { buildContactEmailHtml, buildContactEmailText } = await import('./contact')
    for (const out of [buildContactEmailHtml(rec), buildContactEmailText(rec)]) {
      for (const v of ['Ann Lee', 'Acme', 'ann@acme.com', 'Speaking', 'Hello', '14:05']) expect(out).toContain(v)
      expect(out).not.toContain('Reference')
    }
  })
})
