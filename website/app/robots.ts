// app/robots.ts — this is now the live richpham.com: let search engines in and point them to the sitemap.
import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/seo/metadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/dashboard', '/login', '/signup', '/auth/'] }],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
