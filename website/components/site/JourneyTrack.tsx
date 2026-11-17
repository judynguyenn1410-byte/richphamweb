'use client'
import { useEffect, useState } from 'react'
import { Flag } from 'lucide-react'

// Rich's path, taken from his own About text. Plays through on its own until the visitor clicks a stop.
const steps = [
  { short: 'Entry level', title: 'Started at entry level', text: 'Learned the business from the ground up, hands-on.' },
  { short: 'C-suite', title: 'Rose to the C-suite', text: 'Worked up from entry-level roles to leading at the top.' },
  { short: 'Founder', title: 'Founded multiple companies', text: 'Built ventures across industries and countries, including Pocari Vietnam.' },
  { short: 'Booth MBA', title: 'Chicago Booth MBA', text: 'Earned an MBA from the University of Chicago Booth School of Business, joining a global network of top-tier leaders.' },
  { short: 'Today', title: 'Advising CEOs', text: 'Helping C-level executives and owners get past the plateau and move forward with confidence.' },
]

export function JourneyTrack() {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((v) => (v + 1) % steps.length), 3200)
    return () => clearInterval(t)
  }, [auto])

  const pick = (n: number) => { setAuto(false); setI(n) }
  const pct = (i / (steps.length - 1)) * 80 // the track runs between the first and last stop (10% → 90%)

  return (
    <div className="rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-line backdrop-blur sm:p-6">
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-gray">
        <span>The journey</span>
        <span className="tabular-nums text-gold-dark">{String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}</span>
      </div>

      <div className="relative mt-5">
        <div className="absolute left-[10%] right-[10%] top-[11px] h-[3px] rounded-full bg-line" aria-hidden />
        <div className="absolute left-[10%] top-[11px] h-[3px] rounded-full bg-gradient-to-r from-gold-deep to-gold transition-[width] duration-700 ease-out"
          style={{ width: `${pct}%` }} aria-hidden />
        <ol className="relative grid grid-cols-5">
          {steps.map((s, n) => (
            <li key={s.short} className="flex justify-center">
              <button type="button" onClick={() => pick(n)} aria-pressed={n === i}
                className="group flex flex-col items-center gap-2 text-center focus-visible:outline-none">
                <span className={`grid h-6 w-6 place-items-center rounded-full border-2 transition duration-300 group-focus-visible:ring-4 group-focus-visible:ring-navy/30
                  ${n <= i ? 'border-gold bg-gold' : 'border-line bg-white group-hover:border-gold'}
                  ${n === i ? 'scale-125 shadow-md ring-4 ring-gold/25' : ''}`}>
                  {n === steps.length - 1 && <Flag className="h-3 w-3 text-navy" aria-hidden />}
                </span>
                <span className={`text-[11px] font-bold leading-tight transition sm:text-xs ${n === i ? 'text-navy' : 'text-gray group-hover:text-navy'}`}>{s.short}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div key={i} className="mt-5 min-h-[4.5rem] border-l-2 border-gold pl-4 motion-safe:animate-[hero-rise_.5s_cubic-bezier(.2,.7,.2,1)_both]" aria-live="polite">
        <p className="font-bold text-navy">{steps[i].title}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{steps[i].text}</p>
      </div>
    </div>
  )
}
