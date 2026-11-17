'use client'
import { useRef } from 'react'

// Fixed positions so the server and browser draw the same bubbles.
const BUBBLES = [
  [6, 10, 7, 0], [14, 6, 9, 2.5], [22, 14, 8, 5], [31, 8, 10, 1.2], [40, 5, 7.5, 3.8], [47, 12, 9.5, 6.2],
  [55, 7, 8.5, 0.6], [63, 16, 11, 4.4], [71, 6, 7, 2], [78, 11, 9, 5.6], [86, 8, 8, 1.6], [93, 13, 10, 3.2],
] as const // [left %, size px, seconds to rise, delay]

/** The Pocari banner: drifts slightly with the mouse, bubbles rise through the blue, a light shine sweeps across.
 *  Mouse effects are off on touch screens; all motion is off for reduce-motion users. */
export function PocariBanner({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const ok = () => window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || !ok()) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--px', px.toFixed(3))
    el.style.setProperty('--py', py.toFixed(3))
    el.style.setProperty('--sx', `${(px + 0.5) * 100}%`)
    el.style.setProperty('--sy', `${(py + 0.5) * 100}%`)
  }
  const onLeave = () => { ref.current?.style.setProperty('--px', '0'); ref.current?.style.setProperty('--py', '0') }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="group/banner relative overflow-hidden bg-[#0a50e6]">
      <img src={src} alt={alt}
        className="aspect-[16/6] w-full object-cover transition-transform duration-700 ease-out sm:aspect-[16/5]"
        style={{ transform: 'scale(1.06) translate(calc(var(--px, 0) * -22px), calc(var(--py, 0) * -10px))' }} />

      {/* rising bubbles */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[12%] top-0 overflow-hidden" aria-hidden>
        {BUBBLES.map(([left, size, dur, delay], i) => (
          <span key={i} className="bubble absolute bottom-0 rounded-full border border-white/60 bg-white/15"
            style={{ left: `${left}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `${delay}s` }} />
        ))}
      </div>

      {/* shine that sweeps across every few seconds */}
      <div className="banner-shine pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden />

      {/* light that follows the mouse */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/banner:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--sx, 50%) var(--sy, 50%), rgba(255,255,255,0.22), transparent 60%)' }} aria-hidden />
    </div>
  )
}
