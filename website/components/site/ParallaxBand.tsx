'use client'
import { useEffect, useRef } from 'react'

/**
 * Full-width photo that scrolls at a different speed from the page (parallax):
 * as you scroll down, the picture slides up inside its frame.
 * The image is taller than the frame; we move it by `SHIFT` of its height over the
 * time the band crosses the screen. Turns itself off for "reduce motion" users.
 */
const SHIFT = 0.25 // image is 1 / (1 - SHIFT) times the frame height

export function ParallaxBand({ src, alt, children }: { src: string; alt: string; children?: React.ReactNode }) {
  const frame = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const f = frame.current, i = img.current
      if (!f || !i) return
      const r = f.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the band's top enters at the bottom of the screen, 1 when its bottom leaves at the top
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
      i.style.transform = `translate3d(0, ${(-p * SHIFT * 100).toFixed(2)}%, 0)`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={frame} className="relative isolate h-[240px] overflow-hidden bg-navy sm:h-[320px] lg:h-[400px] xl:h-[440px]">
      <img ref={img} src={src} alt={alt}
        className="absolute inset-x-0 top-0 -z-10 h-[133.4%] w-full object-cover object-[40%_30%] will-change-transform md:object-[center_30%]" />
      {children}
    </section>
  )
}
