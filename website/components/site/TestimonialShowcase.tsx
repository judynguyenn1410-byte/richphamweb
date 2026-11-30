'use client'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

/** A company logo shown under the person's name: `src` for light backgrounds, `srcOnDark` for navy ones, `h` = height in px. */
export type TestimonialLogo = { src: string; srcOnDark: string; alt: string; h: number }
export type Testimonial = { quote: React.ReactNode; name: string; role: string; photo: string; logos?: TestimonialLogo[] }

const INTERVAL = 8000

/** One large quote at a time; rotates on its own, pauses on hover, and can be picked by face or arrows. */
export function TestimonialShowcase({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0) // restarts the progress bar

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => { setI((n) => (n + 1) % items.length); setTick((k) => k + 1) }, INTERVAL)
    return () => clearTimeout(t)
  }, [i, paused, items.length, tick])

  const go = (n: number) => { setI((n + items.length) % items.length); setTick((k) => k + 1) }
  const t = items[i]

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <figure className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white shadow-2xl md:p-14">
        <Quote className="absolute -right-6 -top-6 h-48 w-48 text-white/5" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden />
        <Quote className="h-10 w-10 text-gold" aria-hidden />
        {/* key forces a fresh fade-in on every change */}
        <div key={i} className="motion-safe:animate-[hero-rise_.7s_cubic-bezier(.2,.7,.2,1)_both]" aria-live="polite">
          <blockquote className="relative mt-5 min-h-[9rem] text-xl leading-relaxed md:text-2xl">{t.quote}</blockquote>
          <figcaption className="relative mt-8 flex items-center gap-4">
            <img src={t.photo} alt="" className="h-16 w-16 rounded-full object-cover ring-2 ring-gold" />
            <div>
              <p className="text-lg font-bold">{t.name}</p>
              <p className="text-sm text-gold">{t.role}</p>
            </div>
          </figcaption>
        </div>

        <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
          {/* Faces: click to jump; the active one shows a timer bar */}
          <div className="flex gap-3">
            {items.map((x, n) => (
              <button key={x.name} type="button" onClick={() => go(n)} aria-label={`Show quote from ${x.name}`} aria-current={n === i}
                className={`relative h-12 w-12 overflow-hidden rounded-full transition md:h-14 md:w-14 ${n === i ? 'scale-110 ring-2 ring-gold' : 'opacity-50 grayscale hover:opacity-100 hover:grayscale-0'}`}>
                <img src={x.photo} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous quote" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:border-gold hover:text-gold">
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next quote" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:border-gold hover:text-gold">
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
        {/* timer bar */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10" aria-hidden>
          <div key={`${i}-${tick}`} className="h-full origin-left bg-gold motion-safe:animate-[grow-x_8s_linear_both]"
            style={{ animationPlayState: paused ? 'paused' : 'running' }} />
        </div>
      </figure>
    </div>
  )
}
