'use client'
import { useEffect, useRef } from 'react'

/**
 * Full-width photo with a parallax effect: as you scroll down the page,
 * the picture slides UP inside its frame, noticeably faster than the page.
 *
 * The photo is anchored at its top so heads stay in view for the whole movement.
 * The image is (1 + TRAVEL) times as tall as the frame. While the band crosses
 * the screen, it moves up by TRAVEL × the frame's height (e.g. 0.4 × 480px ≈ 190px).
 * "Reduce motion" users get a still photo.
 */
const TRAVEL = 0.4

export function ParallaxBand({ src, alt, children }: { src: string; alt: string; children?: React.ReactNode }) {
  const frame = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const f = frame.current, i = img.current
    if (!f || !i) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      i.style.transform = `translate3d(0, ${(-TRAVEL / 2) * f.offsetHeight}px, 0)` // centred still
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = f.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the band's top enters at the bottom of the screen, 1 when its bottom leaves at the top
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
      i.style.transform = `translate3d(0, ${(-p * TRAVEL * r.height).toFixed(1)}px, 0)`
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
    <section ref={frame} className="relative isolate h-[300px] overflow-hidden bg-navy sm:h-[380px] lg:h-[480px] xl:h-[540px]">
      <img ref={img} src={src} alt={alt}
        style={{ height: `${(1 + TRAVEL) * 100}%` }}
        className="absolute inset-x-0 top-0 -z-10 w-full object-cover object-[40%_top] will-change-transform md:object-top" />
      {children}
    </section>
  )
}
