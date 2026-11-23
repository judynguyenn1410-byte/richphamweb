// lib/email/contact.ts — sends email notification when someone submits the contact form
import { Resend } from 'resend'
import { TOPIC_LABELS, type ContactInput } from '@/lib/forms/validate'

/** The saved row: the form fields plus the id and time stored in Supabase. */
export type ContactRecord = ContactInput & { id?: string; created_at?: string }

/** Time in Vietnam, e.g. "Mon, 24 Nov 2026, 14:05 (Vietnam time)". */
export function formatReceived(iso?: string): string {
  const d = iso ? new Date(iso) : new Date()
  return d.toLocaleString('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' (Vietnam time)'
}

/** One-line summary shown at the top of the email. */
export function summaryLine(data: ContactInput): string {
  const topicLabel = data.topic ? (TOPIC_LABELS[data.topic] || data.topic) : 'a general enquiry'
  return `${data.full_name} from ${data.company} wrote about ${topicLabel}.`
}

export type SendEmailResult =
  | { ok: true; id?: string }
  | { ok: false; error: string }

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export function buildContactEmailHtml(data: ContactRecord): string {
  const topicLabel = data.topic ? (TOPIC_LABELS[data.topic] || data.topic) : 'General enquiry'
  const safeName = escapeHtml(data.full_name)
  const safeCompany = escapeHtml(data.company)
  const safeEmail = escapeHtml(data.email)
  const safeTopic = escapeHtml(topicLabel)
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Submission</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px 12px; color: #1e293b;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
    <div style="background-color: #0b192c; padding: 24px 32px; border-bottom: 3px solid #d4af37;">
      <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.02em;">
        New Contact Inquiry
      </h1>
      <p style="color: #d4af37; margin: 4px 0 0 0; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em;">
        richpham.com
      </p>
    </div>

    <div style="padding: 32px 28px;">
      <p style="margin: 0 0 20px 0; font-size: 15px; line-height: 1.5; color: #334155;">
        <strong>${escapeHtml(summaryLine(data))}</strong>
      </p>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 10px 12px; font-size: 13px; font-weight: 600; color: #64748b; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0; width: 110px;">Name</td>
          <td style="padding: 10px 12px; font-size: 14px; font-weight: 600; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; font-size: 13px; font-weight: 600; color: #64748b; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">Company</td>
          <td style="padding: 10px 12px; font-size: 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${safeCompany}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; font-size: 13px; font-weight: 600; color: #64748b; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">Email</td>
          <td style="padding: 10px 12px; font-size: 14px; color: #0284c7; border-bottom: 1px solid #e2e8f0;">
            <a href="mailto:${safeEmail}" style="color: #0284c7; text-decoration: none; font-weight: 500;">${safeEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; font-size: 13px; font-weight: 600; color: #64748b; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">Topic</td>
          <td style="padding: 10px 12px; font-size: 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
            <span style="display: inline-block; background-color: #f1f5f9; padding: 3px 10px; border-radius: 9999px; font-size: 12px; font-weight: 600; color: #334155;">
              ${safeTopic}
            </span>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; font-size: 13px; font-weight: 600; color: #64748b; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">Received</td>
          <td style="padding: 10px 12px; font-size: 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">${escapeHtml(formatReceived(data.created_at))}</td>
        </tr>${data.id ? `
        <tr>
          <td style="padding: 10px 12px; font-size: 13px; font-weight: 600; color: #64748b; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">Reference</td>
          <td style="padding: 10px 12px; font-size: 12px; color: #64748b; border-bottom: 1px solid #e2e8f0; font-family: monospace;">${escapeHtml(data.id)}</td>
        </tr>` : ''}
      </table>

      <div style="margin-bottom: 28px;">
        <div style="font-size: 13px; font-weight: 600; color: #64748b; margin-bottom: 8px;">Message:</div>
        <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.6; color: #1e293b; white-space: pre-wrap;">${safeMessage}</div>
      </div>

      <div style="text-align: center; margin-top: 24px;">
        <a href="mailto:${safeEmail}?subject=Re:%20Contact%20Inquiry%20from%20${encodeURIComponent(data.full_name)}"
           style="display: inline-block; background-color: #0b192c; color: #ffffff; padding: 12px 28px; border-radius: 9999px; font-size: 14px; font-weight: 700; text-decoration: none; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          Reply to ${safeName}
        </a>
      </div>
    </div>

    <div style="background-color: #f1f5f9; padding: 16px 32px; font-size: 12px; color: #64748b; text-align: center; border-top: 1px solid #e2e8f0;">
      Sent automatically when someone submits the contact form. Saved in the website database (richpham_contacts).
    </div>
  </div>
</body>
</html>`
}

export function buildContactEmailText(data: ContactRecord): string {
  const topicLabel = data.topic ? (TOPIC_LABELS[data.topic] || data.topic) : 'General enquiry'
  return `New Contact Inquiry from richpham.com

${summaryLine(data)}

Name: ${data.full_name}
Company: ${data.company}
Email: ${data.email}
Topic: ${topicLabel}
Received: ${formatReceived(data.created_at)}${data.id ? `\nReference: ${data.id}` : ''}

Message:
${data.message}`
}

export async function sendContactNotification(data: ContactRecord): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn('[Resend] RESEND_API_KEY is not configured in environment variables.')
    return { ok: false, error: 'RESEND_API_KEY is not configured' }
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || process.env.RESEND_TO_EMAIL || 'tuananhdo0308@gmail.com'
  const fromEmail = process.env.CONTACT_FROM_EMAIL || process.env.RESEND_FROM_EMAIL || 'Rich Pham Contact <onboarding@resend.dev>'

  const topicLabel = data.topic ? (TOPIC_LABELS[data.topic] || data.topic) : 'General enquiry'
  const subject = `[Contact Form] ${data.full_name} (${data.company}) - ${topicLabel}`

  try {
    const resend = new Resend(apiKey)
    const { data: resData, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject,
      html: buildContactEmailHtml(data),
      text: buildContactEmailText(data),
    })

    if (error) {
      console.error('[Resend] API returned an error:', error)
      return { ok: false, error: error.message || 'Resend API error' }
    }

    return { ok: true, id: resData?.id }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error('[Resend] Exception when sending email:', msg)
    return { ok: false, error: msg }
  }
}
