// app/(auth)/signup/page.tsx
import { Suspense } from 'react'
import { getOptionalUser } from '@/lib/auth/guards'
import { redirect } from 'next/navigation'
import { SignupForm } from '@/components/auth/SignupForm'

// Reads the session cookie, so it must sit inside <Suspense> (cacheComponents).
async function RedirectIfSignedIn() {
  const user = await getOptionalUser()
  if (user) redirect('/dashboard')
  return null
}

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <div className="w-full max-w-sm space-y-6 p-6">
        <h1 className="text-2xl font-semibold text-center">Create account</h1>
        <SignupForm />
      </div>
    </div>
  )
}
