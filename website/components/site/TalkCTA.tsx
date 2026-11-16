import Link from 'next/link'
import { ArrowRight, Check, Mic } from 'lucide-react'
import { PointerVars } from './PointerVars'

/** Closing call-to-action used at the bottom of every page (except Contact, which is the destination). */
export function TalkCTA() {
  return (
    <section className="group/cta relative isolate overflow-hidden bg-navy text-white">
      <PointerVars />
      {/* soft spotlight that follows the mouse */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-data-[pointer=on]/cta:opacity-100"
        style={{ background: 'radial-gradient(520px circle at var(--mx) var(--my), rgba(244,212,98,0.14), transparent 60%)' }} aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div className="reveal">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm">
            <span className="h-px w-10 bg-gold" aria-hidden />Let’s talk
          </p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
            Let’s Talk It <span className="font-serif font-semibold italic text-gold">Through</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            If you’re navigating a stage where leadership decisions carry more weight than effort, a short conversation can help clarify whether
            the work makes sense.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {['No pitch deck', 'No pressure', 'Just a thoughtful discussion'].map((x) => (
              <li key={x} className="flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-sm font-semibold ring-1 ring-white/15">
                <Check className="h-4 w-4 text-gold" aria-hidden />{x}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/contact#form"
              className="group/btn inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-bold text-navy shadow-lg shadow-gold/20 transition hover:-translate-y-0.5 hover:bg-gold-deep">
              Start the Conversation
              <ArrowRight className="h-5 w-5 transition group-hover/btn:translate-x-1" aria-hidden />
            </Link>
            <Link href="/contact?topic=speaking#form"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold transition hover:border-gold hover:text-gold">
              <Mic className="h-4 w-4" aria-hidden /> Invite Rich to Speak
            </Link>
          </div>
        </div>

        {/* Portrait with signature */}
        <div className="reveal-right mx-auto flex flex-col items-center lg:mx-0">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full border border-gold/40 motion-safe:animate-[spin_30s_linear_infinite] [border-style:dashed]" aria-hidden />
            <div className="h-56 w-56 overflow-hidden rounded-full ring-4 ring-gold sm:h-64 sm:w-64">
              <img src="/media/rich-portrait.jpg" alt="Rich Pham" className="h-full w-full object-cover object-[50%_20%]" />
            </div>
          </div>
          <p className="mt-6 font-signature text-5xl leading-none text-gold">Rich Pham</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Executive Advisor for Scaling CEOs</p>
        </div>
      </div>
    </section>
  )
}
