import Link from 'next/link'
import { formatDate } from '@/lib/content/format'
import type { PostMeta } from '@/lib/content/posts'
import { categoryName } from '@/lib/content/categories'

/**
 * Blog card. On phones it is a compact row (small square picture on the left, text on the right)
 * so several articles fit on one screen; from tablet size up it is the full card with a large picture.
 */
export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/post/${post.slug}`}
      className="group flex h-full flex-row overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-col">
      {post.image && (
        <div className="relative w-28 shrink-0 overflow-hidden sm:w-auto">
          <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-[16/10] sm:h-auto" />
          {post.category && (
            <span className="absolute left-3 top-3 hidden rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy shadow-sm sm:inline">
              {categoryName(post.category)}
            </span>
          )}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        {post.category && (
          <p className="text-[10px] font-bold uppercase tracking-wider text-gold-dark sm:hidden">{categoryName(post.category)}</p>
        )}
        <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-gray sm:mt-0 sm:text-xs">{formatDate(post.date)} · {post.minutes} min read</p>
        <h3 className="mt-1.5 line-clamp-3 text-[15px] font-bold leading-snug text-navy sm:mt-2 sm:line-clamp-none sm:text-lg">{post.title}</h3>
        <span className="mt-auto pt-2 text-xs font-bold text-gold-dark transition group-hover:translate-x-1 sm:pt-4 sm:text-sm">Read article →</span>
      </div>
    </Link>
  )
}
