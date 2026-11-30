import { Quote } from 'lucide-react'
import type { Testimonial } from './TestimonialShowcase'

/** The first testimonial large on top, the rest as cards in a row underneath. All visible at once. */
export function TestimonialSpotlight({ items }: { items: Testimonial[] }) {
  const [lead, ...rest] = items
  return (
    <div className="space-y-6">
      {/* Lead quote */}
      <figure className="relative overflow-hidden rounded-2xl bg-navy p-8 text-white shadow-2xl md:p-12">
        <Quote className="absolute -right-8 -top-8 h-56 w-56 text-white/5" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden />
        <div className="relative grid gap-8 md:grid-cols-[1fr_220px] md:items-center md:gap-12">
          <div>
            <Quote className="h-10 w-10 text-gold" aria-hidden />
            <blockquote className="mt-5 text-xl font-semibold leading-relaxed text-white/95 md:text-2xl [&_strong]:text-gold">
              {lead.quote}
            </blockquote>
          </div>
          <figcaption className="flex items-center gap-4 border-t border-white/15 pt-6 md:flex-col md:items-start md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <img src={lead.photo} alt="" className="h-20 w-20 shrink-0 rounded-full object-cover ring-4 ring-gold md:h-28 md:w-28" />
            <div>
              <p className="text-lg font-extrabold">{lead.name}</p>
              <p className="mt-1 text-sm font-semibold leading-snug text-gold">{lead.role}</p>
              {lead.logos && (
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  {lead.logos.map((l) => <img key={l.alt} src={l.srcOnDark} alt={l.alt} style={{ height: l.h * 1.15 }} className="w-auto opacity-90" />)}
                </div>
              )}
            </div>
          </figcaption>
        </div>
      </figure>

      {/* The other three */}
      <div className="grid gap-6 md:grid-cols-3">
        {rest.map((t) => (
          <figure key={t.name}
            className="group relative flex flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-7">
            <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
            <Quote className="h-7 w-7 text-gold-deep" aria-hidden />
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/85 [&_strong]:text-navy">{t.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <img src={t.photo} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-gold" />
              <div>
                <p className="font-bold text-navy">{t.name}</p>
                <p className="text-xs font-semibold leading-snug text-gold-dark">{t.role}</p>
                {t.logos && (
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    {t.logos.map((l) => <img key={l.alt} src={l.src} alt={l.alt} style={{ height: l.h }} className="w-auto mix-blend-multiply" />)}
                  </div>
                )}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
