'use client'
import { useEffect, useRef, useState } from 'react'

/** Plays the "iv-*" entrance animations inside it (see globals.css) once, the first time it scrolls into view.
 *  Without JavaScript, or for reduce-motion users, everything simply shows normally. */
export function InView({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'wait' | 'in'>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setState('wait')
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      setState('in')
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return <div ref={ref} data-iv={state} className={className}>{children}</div>
}
