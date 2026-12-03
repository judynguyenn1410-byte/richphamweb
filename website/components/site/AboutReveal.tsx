'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Wraps the text column of the home About section. When the section scrolls into view, every child marked
 * data-rise slides up and fades in, one after another. Before the page's script runs, everything is visible,
 * so the section never looks empty.
 */
export function AboutReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'armed' | 'in'>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setState('armed')
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setState('in'); io.disconnect() }
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const cls = state === 'idle' ? '' : state === 'armed' ? 'rise-group' : 'rise-group is-in'
  return <div ref={ref} className={`${cls} ${className}`}>{children}</div>
}
