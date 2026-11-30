'use client'
import { useEffect, useRef, useState } from 'react'

const PIECES = '.iv-rise, .iv-wipe, .iv-slide, .iv-bar'

/** Plays the "iv-*" entrance animations inside it (see globals.css). Each piece starts on its own,
 *  once it is properly on screen, so nothing finishes before you can see it.
 *  Without JavaScript, or for reduce-motion users, everything simply shows normally. */
export function InView({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setReady(true)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        ;(e.target as HTMLElement).dataset.ivShown = '1'
        io.unobserve(e.target)
      }
    }, { rootMargin: '0px 0px -15% 0px' })
    root.querySelectorAll(PIECES).forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return <div ref={ref} data-iv={ready ? 'wait' : undefined} className={className}>{children}</div>
}
