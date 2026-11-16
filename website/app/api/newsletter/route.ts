// app/api/newsletter/route.ts — saves a newsletter sign-up to public.richpham_newsletter
import { validateNewsletter } from '@/lib/forms/validate'
import { createPublicClient } from '@/lib/supabase/public'

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const result = validateNewsletter(body)
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 })

  const supabase = createPublicClient()
  if (!supabase) {
    console.error('newsletter: Supabase environment variables are missing')
    return Response.json({ error: 'The form is not set up yet. Please try again later.' }, { status: 503 })
  }
  const { error } = await supabase.from('richpham_newsletter').insert(result.value)
  // 23505 = already subscribed (unique email) — treat as success so we don't reveal who is on the list.
  if (error && error.code !== '23505') {
    console.error('newsletter: insert failed', error.code, error.message)
    return Response.json({ error: 'Sorry, something went wrong. Please try again.' }, { status: 500 })
  }
  return Response.json({ ok: true }, { status: 201 })
}
