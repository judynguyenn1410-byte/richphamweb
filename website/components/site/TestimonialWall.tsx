import { Quote } from 'lucide-react'

export type Testimonial = { quote: React.ReactNode; name: string; role: string; photo: string }

// Card looks, in order: the first (most senior) voice is the dark featured card.
const LOOKS = [
  { card: 'bg-navy text-white shadow-2xl', quote: 'text-white/90', icon: 'text-gold', name: 'text-white', role: 'text-gold', big: true },
  { card: 'bg-white text-ink shadow-md ring-1 ring-line', quote: 'text-ink/85', icon: 'text-gold-deep', name: 'text-navy', role: 'text-gold-dark', big: false },
  { card: 'bg-cream text-ink shadow-md ring-1 ring-gold/30', quote: 'text-ink/85', icon: 'text-gold-deep', name: 'text-navy', role: 'text-gold-dark', big: false },
  { card: 'bg-white text-ink shadow-md ring-1 ring-line', quote: 'text-ink/85', icon: 'text-gold-deep', name: 'text-navy', role: 'text-gold-dark', big: false },
]

/** Every testimonial visible at once, in two balanced columns (one column on phones). */
export function TestimonialWall({ items }: { items: Testimonial[] }) {
  return (
    <div className="gap-6 md:columns-2">
      {items.map((t, i) => {
        const look = LOOKS[i % LOOKS.length]
        return (
          <figure key={t.name}
            className={`group relative mb-6 break-inside-avoid overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-9 ${look.card}`}>
            <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
            {look.big && <Quote className="absolute -right-6 -top-6 h-40 w-40 text-white/5" aria-hidden />}
            <Quote className={`h-8 w-8 ${look.icon}`} aria-hidden />
            <blockquote className={`mt-4 leading-relaxed [&_strong]:font-bold ${look.big ? 'text-lg md:text-xl' : 'text-[16px]'} ${look.quote} ${look.big ? '[&_strong]:text-gold' : '[&_strong]:text-navy'}`}>
              {t.quote}
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-4">
              <img src={t.photo} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-gold ring-offset-2 ring-offset-transparent transition group-hover:scale-105" />
              <div>
                <p className={`font-bold ${look.name}`}>{t.name}</p>
                <p className={`text-sm ${look.role}`}>{t.role}</p>
              </div>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
