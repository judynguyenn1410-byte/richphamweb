'use client'
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

/** Copies the given text to the clipboard and shows "Copied" for a moment. */
export function CopyButton({ text, label = 'Copy', dark = false }: { text: string; label?: string; dark?: boolean }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800) } catch { /* clipboard blocked: nothing to do */ }
  }
  return (
    <button type="button" onClick={copy}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
        dark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-navy text-white hover:bg-navy-deep'}`}>
      {done ? <Check className="h-4 w-4 text-gold" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      <span aria-live="polite">{done ? 'Copied' : label}</span>
    </button>
  )
}
