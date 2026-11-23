// app/api/contact/route.ts — saves a contact-form enquiry to public.richpham_contacts and notifies via Resend
import { validateContact } from '@/lib/forms/validate'
import { createPublicClient } from '@/lib/supabase/public'
import { sendContactNotification } from '@/lib/email/contact'

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const result = validateContact(body)
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 })

  const supabase = createPublicClient()
  if (!supabase) {
    console.error('contact: Supabase environment variables are missing')
    return Response.json({ error: 'The form is not set up yet. Please try again later.' }, { status: 503 })
  }
  // No .select(): the public key may insert but not read rows back, so the id and time are set here
  // and the email shows exactly the row that was saved.
  const record = { ...result.value, id: crypto.randomUUID(), created_at: new Date().toISOString() }
  const { error } = await supabase.from('richpham_contacts').insert(record)
  if (error) {
    console.error('contact: insert failed', error.code, error.message)
    return Response.json({ error: 'Sorry, we could not send your message. Please try again.' }, { status: 500 })
  }

  // Send email notification via Resend
  const emailResult = await sendContactNotification(record)
  if (!emailResult.ok) {
    console.warn('contact: Resend notification was not sent:', emailResult.error)
  }

  return Response.json({ ok: true, emailSent: emailResult.ok }, { status: 201 })
}
