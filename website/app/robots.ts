// app/robots.ts — this site is a copy of richpham.com, so crawlers are always blocked.
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', disallow: '/' }] }
}
