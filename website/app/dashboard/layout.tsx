import { Suspense } from 'react'
import { requireAuth } from '@/lib/auth/guards'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'

// requireAuth reads the session cookie, so it must sit inside <Suspense> (cacheComponents).
async function AuthedShell({ children }: { children: React.ReactNode }) {
  const user = await requireAuth()   // redirects to /login if unauthenticated
  return <DashboardLayout user={user}>{children}</DashboardLayout>
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthedShell>{children}</AuthedShell>
    </Suspense>
  )
}
