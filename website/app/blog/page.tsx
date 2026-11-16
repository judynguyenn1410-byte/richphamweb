import type { Metadata } from 'next'
import { PostCard } from '@/components/site/PostCard'
import { TalkCTA } from '@/components/site/TalkCTA'
import { getAllPosts } from '@/lib/content/posts'

export const metadata: Metadata = { title: 'Blog' }

export default function BlogPage() {
  const posts = getAllPosts()
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <img src="/media/39abad_e9b32913f0674339ae86d35fccd8bbc8.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">Insights and Inspiration on the Journey to Legacy</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>
      <TalkCTA />
    </>
  )
}
