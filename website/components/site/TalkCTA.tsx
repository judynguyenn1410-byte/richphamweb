import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { PointerVars } from './PointerVars'

/** Closing call-to-action used at the bottom of every page (except Contact, which is the destination). */
export function TalkCTA() {
  return (
    <section className="group/cta relative isolate overflow-hidden bg-navy text-white">
      <PointerVars />
      {/* Blurred working-session photo behind everything, tinted navy so the text stays readable */}
      <img src="/media/cta-background-blur.jpg" alt="" aria-hidden
        className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover object-[50%_40%]" />
      <div className="absolute inset-0 -z-10 bg-navy/80" aria-hidden />
      {/* soft spotlight that follows the mouse */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-data-[pointer=on]/cta:opacity-100"
        style={{ background: 'radial-gradient(520px circle at var(--mx) var(--my), rgba(244,212,98,0.14), transparent 60%)' }} aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div className="reveal">
          <div className="flex items-center gap-4">
            {/* phones & tablets: a small portrait beside the heading instead of the big circle below */}
            <img src="/media/cta-portrait-navy.jpg" alt="Rich Pham"
              className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-gold sm:h-20 sm:w-20 lg:hidden" />
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm">
                <span className="hidden h-px w-10 bg-gold lg:block" aria-hidden />Let’s talk
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold leading-tight sm:mt-2 sm:text-5xl lg:mt-4">
                Let’s Talk It <span className="text-gold">Through</span>
              </h2>
            </div>
          </div>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            If you’re navigating a stage where leadership decisions carry more weight than effort, a short conversation can help clarify whether
            the work makes sense.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
            {['No pitch deck', 'No pressure', 'Just a thoughtful discussion'].map((x) => (
              <li key={x} className="flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-semibold ring-1 ring-white/15 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
                <Check className="h-3.5 w-3.5 text-gold sm:h-4 sm:w-4" aria-hidden />{x}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9">
            <Link href="/contact#form"
              className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 font-bold sm:w-auto sm:py-4 text-navy shadow-lg shadow-gold/20 transition hover:-translate-y-0.5 hover:bg-gold-deep">
              Start the Conversation
              <ArrowRight className="h-5 w-5 transition group-hover/btn:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Portrait with signature */}
        <div className="reveal-right mx-auto hidden flex-col items-center lg:mx-0 lg:flex">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full border border-gold/40 motion-safe:animate-[spin_30s_linear_infinite] [border-style:dashed]" aria-hidden />
            <div className="h-56 w-56 overflow-hidden rounded-full ring-4 ring-gold sm:h-64 sm:w-64">
              <img src="/media/cta-portrait-navy.jpg" alt="Rich Pham" className="h-full w-full object-cover object-center" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
