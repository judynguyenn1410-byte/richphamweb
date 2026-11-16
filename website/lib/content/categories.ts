// Blog categories — same five as the original richpham.com blog (names and taglines from that site).
export const CATEGORIES = [
  { slug: 'racing-through-life', name: 'Racing Through Life', tagline: 'Business Lessons from the Track' },
  { slug: 'reinvent-to-succeed', name: 'Reinvent to Succeed', tagline: 'Turning Setbacks into Growth' },
  { slug: 'people-s-power', name: 'People Power', tagline: 'Nurturing Talent for Business Success' },
  { slug: 'lessons-from-the-real-world', name: 'Lessons from the Real World', tagline: 'Practical Wisdom for Founders' },
  { slug: 'curiosity-driven-leadership', name: 'Curiosity-Driven Leadership', tagline: 'Never Stop Learning' },
] as const

export type CategorySlug = (typeof CATEGORIES)[number]['slug']
export const categoryName = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name ?? ''
