import Link from 'next/link'
import { formatDate } from '@/lib/content/format'
import type { PostMeta } from '@/lib/content/posts'
import { categoryName } from '@/lib/content/categories'

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/post/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {post.image && (
        <div className="relative overflow-hidden">
          <img src={post.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" />
          {post.category && (
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy shadow-sm">
              {categoryName(post.category)}
            </span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray">{formatDate(post.date)} · {post.minutes} min read</p>
        <h3 className="mt-2 text-lg font-bold leading-snug text-navy">{post.title}</h3>
        <span className="mt-auto pt-4 text-sm font-bold text-gold-dark transition group-hover:translate-x-1">Read article →</span>
      </div>
    </Link>
  )
}
