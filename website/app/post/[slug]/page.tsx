import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatDate, getAllPosts, getPost, readMinutes } from '@/lib/content/posts'
import { TalkCTA } from '@/components/site/TalkCTA'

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
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Link href="/blog" className="text-sm font-semibold text-navy hover:underline">← All posts</Link>
        <p className="mt-6 text-sm text-gray">{formatDate(post.date)} · {readMinutes(post.body)} min read</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">{post.title}</h1>
        {post.image && <img src={post.image} alt="" className="mt-8 w-full rounded-lg object-cover" />}
        <div className="prose-post mt-8">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
        </div>
      </article>
      <TalkCTA />
    </>
  )
}
