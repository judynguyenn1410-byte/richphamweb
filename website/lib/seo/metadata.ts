// lib/seo/metadata.ts
import type { Metadata } from 'next'

// `||` (not `??`) so an empty value in .env.local falls through instead of crashing new URL().
export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

/**
 * Base metadata merged into every page via Next.js metadata merging.
 * Export this from app/layout.tsx as `export const metadata`.
 */
export const baseMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Rich Pham | Executive Advisor for Scaling CEOs',
    template: '%s | Rich Pham',
  },
  description: 'Rich Pham helps founders, CEOs and owners remove leadership bottlenecks, sharpen focus and scale with confidence. 30+ years of operating experience across 16+ countries.',
  openGraph: {
    type: 'website',
    siteName: 'Rich Pham',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

/**
 * Build page-level metadata that merges with the base.
 * Use in generateMetadata() or as a static export.
 */
export function buildMetadata(overrides: {
  title: string
  description: string
  path: string
  ogImage?: string
}): Metadata {
  const url = `${BASE_URL}${overrides.path}`
  return {
    title: overrides.title,
    description: overrides.description,
    alternates: { canonical: url },
    openGraph: {
      title: overrides.title,
      description: overrides.description,
      url,
      images: overrides.ogImage
        ? [{ url: overrides.ogImage, width: 1200, height: 630 }]
        : undefined,
    },
    twitter: {
      title: overrides.title,
      description: overrides.description,
      images: overrides.ogImage ? [overrides.ogImage] : undefined,
    },
  }
}
