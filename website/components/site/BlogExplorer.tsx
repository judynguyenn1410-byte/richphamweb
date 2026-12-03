'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, X } from 'lucide-react'
import { PostCard } from './PostCard'
import { CATEGORIES, categoryName } from '@/lib/content/categories'
import { formatDate } from '@/lib/content/format'
import type { PostMeta } from '@/lib/content/posts'

/** Blog listing with category filters and instant search. The chosen category is kept in the address (?category=…). */
export function BlogExplorer({ posts }: { posts: PostMeta[] }) {
  const [cat, setCat] = useState<string>('all')
  const [q, setQ] = useState('')

  // Pick up ?category= from the address (e.g. links from old Wix category pages).
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category')
    if (c && CATEGORIES.some((x) => x.slug === c)) setCat(c) // eslint-disable-line react-hooks/set-state-in-effect
  }, [])
  const choose = (c: string) => {
    setCat(c)
    const url = new URL(window.location.href)
    if (c === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', c)
    window.history.replaceState(null, '', url)
  }

  const counts = useMemo(() => Object.fromEntries(CATEGORIES.map((c) => [c.slug, posts.filter((p) => p.category === c.slug).length])), [posts])
  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return posts.filter((p) => (cat === 'all' || p.category === cat) &&
      (!term || p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)))
  }, [posts, cat, q])

  const showFeatured = cat === 'all' && !q.trim() && list.length > 0
  const [featured, ...rest] = showFeatured ? list : [undefined, ...list]
  const current = CATEGORIES.find((c) => c.slug === cat)

  return (
    <div>
      {/* Controls */}
      <div className="sticky top-20 z-30 -mx-4 border-b border-line bg-white/90 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            {[{ slug: 'all', name: 'All articles' }, ...CATEGORIES].map((c) => {
              const on = cat === c.slug
              return (
                <button key={c.slug} type="button" onClick={() => choose(c.slug)} aria-pressed={on}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    on ? 'bg-navy text-white shadow-md' : 'bg-cream text-navy ring-1 ring-gold/40 hover:ring-navy'}`}>
                  {c.name}
                  <span className={`rounded-full px-1.5 text-[11px] font-bold ${on ? 'bg-gold text-navy' : 'bg-white text-gray'}`}>
                    {c.slug === 'all' ? posts.length : counts[c.slug]}
                  </span>
                </button>
              )
            })}
          </div>
          <label className="relative block lg:w-72">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles…"
              className="h-11 w-full rounded-full border border-line bg-white pl-10 pr-10 text-sm outline-none transition focus:border-navy focus:ring-4 focus:ring-gold/25" />
            {q && (
              <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray hover:text-navy">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      {/* Category intro */}
      {current && (
        <div className="mt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">{current.name}</p>
          <h2 className="mt-1 text-3xl font-extrabold text-navy">{current.tagline}</h2>
        </div>
      )}

      {/* Featured (newest) */}
      {featured && (
        <Link href={`/post/${featured.slug}`}
          className="group mt-10 grid overflow-hidden rounded-3xl bg-navy text-white shadow-xl md:grid-cols-[1.2fr_1fr]">
          <div className="overflow-hidden">
            <img src={featured.image} alt="" className="h-48 w-full object-cover transition sm:h-full sm:max-h-[420px] duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-7 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Featured · {categoryName(featured.category)}</p>
            <h2 className="mt-2 text-xl font-extrabold leading-tight sm:mt-3 sm:text-2xl md:text-3xl">{featured.title}</h2>
            {featured.description && <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-white/80 sm:mt-4 sm:line-clamp-none sm:text-base">{featured.description}</p>}
            <p className="mt-4 text-sm text-white/60 sm:mt-6">{formatDate(featured.date)} · {featured.minutes} min read</p>
            <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 sm:mt-6 sm:px-6 sm:py-3 text-sm font-bold text-navy transition group-hover:bg-gold-deep">
              Read the story →
            </span>
          </div>
        </Link>
      )}

      {/* Grid */}
      {rest.length > 0 ? (
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => p && <div key={p.slug} className="reveal"><PostCard post={p} /></div>)}
        </div>
      ) : !featured && (
        <div className="mt-16 text-center">
          <p className="text-lg font-bold text-navy">No articles match “{q}”.</p>
          <button type="button" onClick={() => { setQ(''); choose('all') }} className="mt-3 text-sm font-semibold text-gold-dark underline">Show all articles</button>
        </div>
      )}
    </div>
  )
}
