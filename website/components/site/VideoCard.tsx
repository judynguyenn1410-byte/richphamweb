'use client'
import { useState } from 'react'
import { Play } from 'lucide-react'

/** A YouTube video that shows its thumbnail first and only loads the player when clicked (keeps the page fast). */
export function VideoCard({ id, title, source }: { id: string; title: string; source: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="group overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-line">
      <div className="relative aspect-video bg-navy">
        {playing ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 h-full w-full" aria-label={`Play video: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-navy/30 transition group-hover:bg-navy/45" aria-hidden />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-navy shadow-xl transition group-hover:scale-110">
              <Play className="ml-1 h-7 w-7 fill-navy" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="p-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">{source}</p>
        <p className="mt-1.5 text-lg font-bold leading-snug text-navy">{title}</p>
      </figcaption>
    </figure>
  )
}
