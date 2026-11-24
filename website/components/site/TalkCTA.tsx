import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

/** Closing call-to-action used at the bottom of every page (except Contact, which is the destination).
 *  Split layout: a real conversation photo on one side, a plain navy panel with the invitation on the other. */
export function TalkCTA() {
  return (
    <section className="bg-navy text-white">
      <div className="grid lg:grid-cols-2">
        {/* Photo: Rich in conversation (phones: a short band on top) */}
        <div className="relative h-56 sm:h-72 lg:h-auto lg:min-h-[440px]">
          <img src="/media/media-always-say-yes.jpg" alt="Rich Pham in conversation with a colleague"
            className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
        </div>

        {/* Invitation */}
        <div className="flex items-center px-4 py-12 sm:px-10 md:py-16 lg:px-16">
          <div className="max-w-lg">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm">Let’s talk</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Let’s Talk It <span className="text-gold">Through</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/85">
              If you’re navigating a stage where leadership decisions carry more weight than effort, a short conversation can help clarify whether
              the work makes sense.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/contact#form"
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-bold text-navy transition hover:bg-gold-deep">
                Start the Conversation
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden />
              </Link>
              <a href="https://www.linkedin.com/in/richpham/" target="_blank" rel="noopener noreferrer"
                className="text-sm font-bold text-white/80 underline-offset-4 hover:text-gold hover:underline">
                Or connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
