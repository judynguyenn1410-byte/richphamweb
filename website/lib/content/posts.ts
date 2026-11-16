// lib/content/posts.ts — blog posts live as markdown in content/posts/<slug>.md
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

export type PostMeta = {
  slug: string
  title: string
  date: string
  image: string
  description: string
  category: string
  minutes: number
}
export type Post = PostMeta & { body: string }

const DIR = path.join(process.cwd(), 'content', 'posts')

function read(slug: string): Post | null {
  const file = path.join(DIR, `${slug}.md`)
  if (!fs.existsSync(file)) return null
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ''),
    image: String(data.image ?? ''),
    description: String(data.description ?? ''),
    category: String(data.category ?? ''),
    minutes: Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 230)),
    body: content,
  }
}

export function getAllPosts(): PostMeta[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => read(f.replace(/\.md$/, '')))
    .filter((p): p is Post => p !== null)
    .map(({ body: _body, ...meta }) => meta)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)))
}

export function getPost(slug: string): Post | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null
  return read(slug)
}

// formatDate lives in ./format so browser-side components can use it without file-system code.
export { formatDate } from './format'

export function readMinutes(body: string): number {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 230))
}
