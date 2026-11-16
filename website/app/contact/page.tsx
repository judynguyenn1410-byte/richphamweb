import type { Metadata } from 'next'
import { ArrowDown, ExternalLink } from 'lucide-react'
import { ContactExperience } from '@/components/site/ContactExperience'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <>
      {/* Opening: text on navy, photo on the right */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_360px] md:py-24">
          <div>
            <p className="hero-rise flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm" style={{ '--d': '0.1s' } as React.CSSProperties}>
              <span className="h-px w-10 bg-gold" aria-hidden />Contact
            </p>
            <h1 className="hero-rise mt-4 text-4xl font-extrabold leading-tight sm:text-6xl" style={{ '--d': '0.25s' } as React.CSSProperties}>
              Let&apos;s Work <span className="font-serif font-semibold italic text-gold">Together</span>
            </h1>
            <p className="hero-rise mt-6 max-w-xl text-lg leading-relaxed text-white/85" style={{ '--d': '0.4s' } as React.CSSProperties}>
              Want me to speak, mentor, or help you think through your next move? Whether it&apos;s a one-on-one conversation, a company workshop,
              or sharing my story at your event, I’m here for it.
            </p>
            <p className="hero-rise mt-4 text-lg font-semibold text-gold" style={{ '--d': '0.5s' } as React.CSSProperties}>
              Drop me a message, and let’s see how we can work together.
            </p>
            <div className="hero-rise mt-8 flex flex-wrap items-center gap-4" style={{ '--d': '0.6s' } as React.CSSProperties}>
              <a href="#form" className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-navy shadow-lg transition hover:-translate-y-0.5 hover:bg-gold-deep">
                Send a message <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" aria-hidden />
              </a>
              <a href="https://www.linkedin.com/in/richpham/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:border-gold hover:text-gold">
                Connect on LinkedIn <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xs md:max-w-none">
            <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-gold" aria-hidden />
            <img src="/media/39abad_42495638983147e0b004329c48b3c8df.png" alt="Rich Pham"
              className="hero-photo relative aspect-[3/4] w-full rounded-2xl object-cover object-top shadow-2xl" />
          </div>
        </div>
      </section>

      <ContactExperience />
    </>
  )
}
