import Link from 'next/link'
import { NAV } from './nav'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-bold">Join the Leadership &amp; Growth Newsletter</h2>
          <div className="mt-4 max-w-sm"><NewsletterForm /></div>
        </div>
        <div className="md:text-right">
          <p className="text-lg font-extrabold tracking-[0.2em]">RICH PHAM</p>
          <nav className="mt-4 flex flex-wrap gap-6 md:justify-end" aria-label="Footer">
            {NAV.map((n) => <Link key={n.href} href={n.href} className="hover:text-gold">{n.label}</Link>)}
            <a href="https://www.linkedin.com/in/richpham/" target="_blank" rel="noopener noreferrer" className="hover:text-gold">LinkedIn</a>
          </nav>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm text-white/70">
        Copyright © 2025 Rich Pham. All Rights Reserved.
      </p>
    </footer>
  )
}
