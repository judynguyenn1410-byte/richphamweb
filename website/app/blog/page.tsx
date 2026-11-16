import type { Metadata } from 'next'
import { BlogExplorer } from '@/components/site/BlogExplorer'
import { TalkCTA } from '@/components/site/TalkCTA'
import { getAllPosts } from '@/lib/content/posts'
import { CATEGORIES } from '@/lib/content/categories'

export const metadata: Metadata = { title: 'Blog' }

export default function BlogPage() {
  const posts = getAllPosts()
  return (
    <>
      {/* Editorial header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-white to-sand">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 md:pb-12 md:pt-20">
          <p className="hero-rise flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm" style={{ '--d': '0.1s' } as React.CSSProperties}>
            <span className="h-px w-10 bg-gold" aria-hidden />The Blog
          </p>
          <h1 className="hero-rise mt-4 max-w-3xl text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl" style={{ '--d': '0.25s' } as React.CSSProperties}>
            Insights and Inspiration on the <span className="font-serif font-semibold italic text-gold-dark">Journey to Legacy</span>
          </h1>
          <p className="hero-rise mt-5 text-lg text-ink/75" style={{ '--d': '0.4s' } as React.CSSProperties}>
            {posts.length} articles across {CATEGORIES.length} themes.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <BlogExplorer posts={posts} />
        </div>
      </section>

      <TalkCTA />
    </>
  )
}
