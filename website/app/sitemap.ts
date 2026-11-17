// app/sitemap.ts
import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/seo/metadata'
import { getAllPosts } from '@/lib/content/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/blog', '/media', '/contact'].map((p) => ({ url: `${BASE_URL}${p}` }))
  const posts = getAllPosts().map((p) => ({ url: `${BASE_URL}/post/${p.slug}`, lastModified: p.date }))
  return [...pages, ...posts]
}
