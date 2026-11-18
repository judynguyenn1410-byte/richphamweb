// Rich's path, shown all at once (no clicking needed): each stop has its logo and one short line.
type Logo = { src?: string; text?: string; alt: string; h: number }
const steps: { label: string; text: string; logos: Logo[]; flag?: boolean }[] = [
  { label: 'Booth MBA', text: 'MBA, University of Chicago Booth School of Business.', logos: [{ src: '/media/logo-booth.png', alt: 'Chicago Booth', h: 48 }] },
  { label: 'Entry level', text: 'Started at Procter & Gamble, learning the business hands-on.', logos: [{ src: '/media/logo-pg.png', alt: 'Procter & Gamble', h: 48 }] },
  { label: 'C-suite', text: 'Senior leadership at Fortune 500 companies.', logos: [{ src: '/media/logo-cocacola.png', alt: 'Coca-Cola', h: 24 }, { src: '/media/logo-jnj.png', alt: 'Johnson & Johnson', h: 15 }] },
  { label: 'Founder', text: 'Founded Pocari Sweat Vietnam and led it to #1.', logos: [{ src: '/media/logo-pocari.png', alt: 'Pocari Sweat', h: 42 }] },
  { label: 'Today', text: 'With Gradion, and advising founders and CEOs.', logos: [{ src: '/media/logo-gradion.png', alt: 'Gradion', h: 28 }], flag: true },
]

function Logos({ logos, scale = 1, box = 'h-16' }: { logos: Logo[]; scale?: number; box?: string }) {
  return (
    <div className={`flex ${box} flex-col items-center justify-center gap-1.5`}>
      {logos.map((l) => l.src
        ? <img key={l.alt} src={l.src} alt={l.alt} style={{ height: Math.round(l.h * scale) }} className="w-auto max-w-full object-contain" />
        : <span key={l.alt} role="img" aria-label={l.alt} className="text-2xl font-black italic tracking-tight text-[#003da5]">{l.text}</span>)}
    </div>
  )
}

export function JourneyTrack() {
  return (
    <div className="rounded-lg bg-white/90 p-5 shadow-sm ring-1 ring-line backdrop-blur sm:p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray">The journey</p>

      {/* Phones: a compact vertical timeline, logo in a small box beside each stop */}
      <ol className="relative mt-4 space-y-3 md:hidden">
        <span className="absolute bottom-6 left-[9px] top-6 w-[2px] bg-gold/50" aria-hidden />
        {steps.map((s) => (
          <li key={s.label} className="relative flex items-center gap-3">
            <span className="relative z-10 h-5 w-5 shrink-0 rounded-full border-[3px] border-white bg-gold shadow" aria-hidden />
            <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-md bg-cream/70 px-2 ring-1 ring-line">
              <Logos logos={s.logos} scale={0.62} box="h-12" />
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-bold leading-tight text-navy">{s.label}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-ink/70">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* Larger screens: five columns along a gold line */}
      <ol className="relative mt-6 hidden grid-cols-5 gap-3 md:grid">
        <span className="absolute left-[10%] right-[10%] top-[11px] h-[3px] rounded-full bg-line" aria-hidden />
        <span className="draw-x absolute left-[10%] right-[10%] top-[11px] h-[3px] rounded-full bg-gradient-to-r from-gold-deep to-gold" style={{ '--d': '1.1s' } as React.CSSProperties} aria-hidden />
        {steps.map((s, i) => (
          <li key={s.label} className="group relative flex flex-col items-center text-center">
            <span className="hero-rise relative z-10 grid h-6 w-6 place-items-center rounded-full border-4 border-white bg-gold shadow transition group-hover:scale-125"
              style={{ '--d': `${1.2 + i * 0.12}s` } as React.CSSProperties} aria-hidden />
            <div className="mt-4 w-full rounded-md px-1 py-2 transition group-hover:bg-cream">
              <Logos logos={s.logos} />
            </div>
            <p className="mt-2 text-xs font-extrabold uppercase tracking-wider text-navy">{s.label}</p>
            <p className="mt-1 text-[12.5px] leading-snug text-ink/70">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
