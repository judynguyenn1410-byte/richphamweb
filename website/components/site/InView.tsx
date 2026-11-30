'use client'
import { useEffect, useRef, useState } from 'react'

/** Each ".iv-pop" block inside it slowly pops up (fade + rise + grow) the moment it starts to appear on screen.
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
    })
    root.querySelectorAll('.iv-pop').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return <div ref={ref} data-iv={ready ? 'wait' : undefined} className={className}>{children}</div>
}
