import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatDate, getAllPosts, getPost, readMinutes } from '@/lib/content/posts'
import { TalkCTA } from '@/components/site/TalkCTA'
import { categoryName } from '@/lib/content/categories'

// Same URL shape as the Wix site (/post/<slug>) so existing links keep working.
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return { title: post.title, description: post.description, openGraph: { images: post.image ? [post.image] : [] } }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  // The cover image is usually the first image in the body too — drop the duplicate.
  const body = post.body.replace(new RegExp(`!\\[[^\\]]*\\]\\(${post.image.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)\\s*`), '')

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-14">
        <Link href="/blog" className="text-sm font-semibold text-navy hover:underline">← All posts</Link>
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray sm:mt-6 sm:text-sm">
          {post.category && (
            <Link href={`/blog?category=${post.category}`} className="rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy ring-1 ring-gold/50 hover:bg-gold">
              {categoryName(post.category)}
            </Link>
          )}
          {formatDate(post.date)} · {readMinutes(post.body)} min read
        </p>
        <h1 className="mt-2 text-2xl font-extrabold leading-tight text-navy sm:text-4xl">{post.title}</h1>
        {post.image && <img src={post.image} alt="" className="mt-5 aspect-[16/10] w-full rounded-lg object-cover sm:mt-8 sm:aspect-auto" />}
        <div className="prose-post mt-6 sm:mt-8">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
        </div>
      </article>
      <TalkCTA />
    </>
  )
}
