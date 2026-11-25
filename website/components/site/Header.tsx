'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from './nav'

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const active = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-40 bg-navy text-white">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-extrabold tracking-[0.2em]">RICH PHAM</Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className={`text-[15px] font-semibold hover:text-gold ${active(n.href) ? 'text-gold' : ''}`}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact?topic=speaking#form" className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy hover:bg-gold-deep">
            Invite Rich to Speak
          </Link>
        </nav>
        <button type="button" className="md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          onClick={() => setOpen((o) => !o)}>
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/15 px-4 pb-6 md:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
              className={`block py-3 text-lg font-semibold ${active(n.href) ? 'text-gold' : ''}`}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact?topic=speaking#form" onClick={() => setOpen(false)}
            className="mt-3 inline-block rounded-full bg-gold px-5 py-2.5 font-bold text-navy">
            Invite Rich to Speak
          </Link>
        </nav>
      )}
    </header>
  )
}
