'use client'
import { useEffect, useRef } from 'react'

/**
 * Drop inside any element: tracks the mouse over that element and exposes it as CSS variables
 *   --mx / --my : position in px (for a spotlight that follows the cursor)
 *   --px / --py : -1…1 from the centre (for small parallax shifts)
 * Does nothing on touch screens or for reduce-motion users.
 */
export function PointerVars() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const host = ref.current?.parentElement
    if (!host) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect()
        const x = e.clientX - r.left, y = e.clientY - r.top
        host.style.setProperty('--mx', `${x}px`)
        host.style.setProperty('--my', `${y}px`)
        host.style.setProperty('--px', ((x / r.width) * 2 - 1).toFixed(3))
        host.style.setProperty('--py', ((y / r.height) * 2 - 1).toFixed(3))
        host.dataset.pointer = 'on'
      })
    }
    const onLeave = () => { host.style.setProperty('--px', '0'); host.style.setProperty('--py', '0'); delete host.dataset.pointer }
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    return () => { host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(raf) }
  }, [])
  return <span ref={ref} hidden />
}
