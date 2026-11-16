import Link from 'next/link'
import { formatDate, type PostMeta } from '@/lib/content/posts'

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/post/${post.slug}`} className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:shadow-md">
      {post.image && (
        <img src={post.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition group-hover:scale-[1.02]" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-gray">{formatDate(post.date)}</p>
        <h3 className="mt-2 text-lg font-bold leading-snug text-navy group-hover:underline">{post.title}</h3>
      </div>
    </Link>
  )
}
