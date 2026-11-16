'use client'
import { useRef } from 'react'

/** Tilts its content slightly in 3D toward the mouse, with a soft moving shine. Off on touch screens / reduce motion. */
export function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const ok = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || !ok()) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) scale(1.02)`
    el.style.setProperty('--sx', `${(px + 0.5) * 100}%`)
    el.style.setProperty('--sy', `${(py + 0.5) * 100}%`)
  }
  const onLeave = () => { if (ref.current) ref.current.style.transform = '' }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}
      className={`group/tilt relative transition-transform duration-200 ease-out [transform-style:preserve-3d] ${className}`}>
      {children}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={{ background: 'radial-gradient(400px circle at var(--sx,50%) var(--sy,50%), rgba(255,255,255,0.18), transparent 50%)' }} aria-hidden />
    </div>
  )
}
