'use client'
import { useState } from 'react'

export type FormStatus = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

export function useFormSubmit(endpoint: string, toBody: (fd: FormData) => Record<string, unknown>) {
  const [status, setStatus] = useState<FormStatus>({ kind: 'idle' })
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toBody(new FormData(form))),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) return setStatus({ kind: 'error', message: json.error ?? 'Something went wrong. Please try again.' })
      form.reset()
      setStatus({ kind: 'sent' })
    } catch {
      setStatus({ kind: 'error', message: 'Network error. Please try again.' })
    }
  }
  return { status, setStatus, onSubmit }
}
