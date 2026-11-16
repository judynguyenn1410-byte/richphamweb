'use client'
import { useEffect, useRef, useState } from 'react'
import { MapPin } from 'lucide-react'
import type { WorldMapData } from '@/lib/map/world'

const W = 960, H = 470
type Box = [number, number, number, number] // x, y, width, height

/** Box around the Southeast Asia places, padded and stretched to the map's shape. */
function regionBox(all: WorldMapData['places']): Box {
  const places = all.filter((p) => p.sea)
  const xs = places.flatMap((p) => [p.box[0], p.box[2], p.x]), ys = places.flatMap((p) => [p.box[1], p.box[3], p.y])
  let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys)
  const pad = 40; x0 -= pad; x1 += pad; y0 -= pad; y1 += pad
  let w = x1 - x0, h = y1 - y0
  if (w / h < W / H) { const nw = h * (W / H); x0 -= (nw - w) / 2; w = nw } else { const nh = w * (H / W); y0 -= (nh - h) / 2; h = nh }
  return [x0, y0, w, h]
}

export function GlobalMap({ data }: { data: WorldMapData }) {
  const world: Box = [0, 0, W, H]
  const region = regionBox(data.places)
  const [zoomed, setZoomed] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [vb, setVb] = useState<Box>(world)
  const raf = useRef(0)

  // Smoothly animate between the world view and the zoomed region.
  useEffect(() => {
    const target = zoomed ? region : world
    const from = vb
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now(), dur = reduce ? 0 : 900
    const step = (t: number) => {
      const p = dur === 0 ? 1 : Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 3)
      setVb(from.map((v, i) => v + (target[i] - v) * e) as Box)
      if (p < 1) raf.current = requestAnimationFrame(step)
    }
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomed])

  const scale = vb[2] / W // shrink pins/strokes as we zoom in so they stay the same size on screen
  const current = data.places.find((p) => p.key === active)
  // Keep the pop-up inside the map: flip below the pin near the top edge, and stay clear of the sides.
  const popTop = current ? ((current.y - vb[1]) / vb[3]) * 100 : 0
  const popLeft = current ? Math.min(85, Math.max(15, ((current.x - vb[0]) / vb[2]) * 100)) : 0
  const popBelow = popTop < 40
  const pick = (key: string) => { setActive(key); setZoomed(!!data.places.find((p) => p.key === key)?.sea) }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
      {/* Map */}
      <div className="relative overflow-hidden rounded-2xl bg-cream shadow-2xl shadow-black/30 ring-1 ring-gold/40">
        <div className="absolute left-3 top-3 z-10 flex rounded-full bg-navy p-1 text-xs font-bold shadow-md">
          {[['World', false], ['Southeast Asia', true]].map(([label, z]) => (
            <button key={String(label)} type="button" onClick={() => setZoomed(z as boolean)}
              className={`rounded-full px-3 py-1.5 transition ${zoomed === z ? 'bg-gold text-navy' : 'text-white/80 hover:text-white'}`}>
              {label as string}
            </button>
          ))}
        </div>

        <svg viewBox={vb.join(' ')} className="block h-auto w-full" role="img" aria-label="World map highlighting the countries where Rich Pham has led">
          <g fill="rgba(17,47,91,0.16)" stroke="#fffdf0" strokeWidth={0.6 * scale}>
            {data.land.map((d, i) => <path key={i} d={d} />)}
          </g>
          {data.places.filter((p) => p.d).map((p) => (
            <path key={p.key} d={p.d} strokeWidth={0.8 * scale}
              className={`cursor-pointer stroke-navy transition-colors ${active === p.key ? 'fill-gold-deep' : 'fill-gold-deep/70 hover:fill-gold-deep'}`}
              onMouseEnter={() => setActive(p.key)} onClick={() => pick(p.key)} />
          ))}
          {data.places.map((p) => (
            <g key={p.key} transform={`translate(${p.x} ${p.y}) scale(${scale})`} className="cursor-pointer"
              onMouseEnter={() => setActive(p.key)} onClick={() => pick(p.key)}>
              <circle r={14} className={`fill-navy/25 ${active === p.key ? '' : 'motion-safe:animate-ping'}`} style={{ transformOrigin: 'center', transformBox: 'fill-box' }} />
              <circle r={5.5} className="fill-navy stroke-gold" strokeWidth={2.5} />
            </g>
          ))}
        </svg>

        {/* Pop-up for the selected country */}
        {current && (
          <div className={`pointer-events-none absolute z-10 w-56 -translate-x-1/2 rounded-xl bg-navy p-4 text-white shadow-2xl ring-1 ring-gold/50 ${
              popBelow ? 'translate-y-[14px]' : '-translate-y-[calc(100%+14px)]'}`}
            style={{ left: `${popLeft}%`, top: `${popTop}%` }}>
            <p className="flex items-center gap-2 font-extrabold"><MapPin className="h-4 w-4 text-gold" aria-hidden />{current.name}</p>
            {current.note && <p className="mt-1 text-sm leading-snug text-white/80">{current.note}</p>}
            <span className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-navy ${popBelow ? '-top-1.5' : '-bottom-1.5'}`} aria-hidden />
          </div>
        )}
      </div>

      {/* Country list — also works with keyboard and on phones */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Where I’ve led</p>
        <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
          {data.places.map((p) => (
            <li key={p.key}>
              <button type="button" onMouseEnter={() => setActive(p.key)} onFocus={() => setActive(p.key)} onClick={() => pick(p.key)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left transition ${
                  active === p.key ? 'bg-gold text-navy' : 'bg-white/[0.06] text-white hover:bg-white/[0.12]'}`}>
                <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                <span>
                  <span className="block font-bold">{p.name}</span>
                  {p.note && <span className={`block text-xs ${active === p.key ? 'text-navy/75' : 'text-white/60'}`}>{p.note}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-white/50">Hover or tap a country to see more.</p>
      </div>
    </div>
  )
}
