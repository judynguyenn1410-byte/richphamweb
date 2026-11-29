import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calendar, Compass, Download, ExternalLink, Flag, Headphones, Landmark, Languages, MessagesSquare, Mic, Play, Trophy } from 'lucide-react'
import { CopyButton } from '@/components/site/CopyButton'
import { VideoCard } from '@/components/site/VideoCard'
import { PostCard } from '@/components/site/PostCard'
import { getAllPosts } from '@/lib/content/posts'
import { CATEGORIES } from '@/lib/content/categories'

export const metadata: Metadata = { title: 'Media' }

// Every fact below is taken from elsewhere on this site (Home and About pages).
const SHORT_BIO =
  'Rich Pham is a business leader and advisor with 30+ years of operating experience. He has served as CEO, COO, Chairman, Chief of Staff and board-level leader across 16+ countries in Asia, Europe and the Middle East, and today works with founders, CEOs and owners at the post-traction stage.'
const LONG_BIO = `${SHORT_BIO} He founded Pocari Sweat Vietnam, growing it to #1 market share within three years and a valuation above $200 million, and has led turnarounds and category-leading growth at Danone and Coca-Cola. He holds an MBA from the University of Chicago Booth School of Business, is a founding member and former President of Entrepreneurs’ Organization (EO) Vietnam, and has more than 45 podium finishes as a racing driver.`

const PHOTOS = [
  { src: '/media/rich-about-slate.jpg', label: 'Studio portrait', aspect: 'aspect-square' },
  { src: '/media/hero-rich.jpg', label: 'Executive portrait', aspect: 'aspect-square' },
  { src: '/media/rich-portrait.jpg', label: 'Classic portrait', aspect: 'aspect-square' },
  { src: '/media/racing-cockpit.jpg', label: 'On the track', aspect: 'aspect-square' },
]

// The ways Rich can be booked
const ROLES = [
  { icon: Mic, title: 'Conference Speaker', text: 'Keynotes and panels on leadership and scaling.' },
  { icon: Headphones, title: 'Podcast Guest', text: 'Candid conversations on building and leading.' },
  { icon: Compass, title: 'Coach for CEOs', text: 'One-to-one coaching for founders and CEOs.' },
  { icon: Landmark, title: 'Non-Executive Director', text: 'Board roles backed by operating experience.' },
  { icon: MessagesSquare, title: 'Sounding Board', text: 'A trusted outside view on big decisions.' },
]

// Appearances and ventures. Add new ones to the list; fields marked ? are optional.
type Feature = {
  kind: string; source: string; title: string; byline?: string; date?: string; language?: string
  summary: string; topics?: string[]; wins?: string[]; image: string; imageAlt: string; url: string; cta: string; podcast?: boolean
  alt?: { label: string; url: string } // optional second button
  speaking?: boolean
}
const FEATURES: Feature[] = [
  {
    // One conversation, two releases: the full live session on YouTube (May 2025) and an edited episode on digital kompakt (July 2025)
    kind: 'Live podcast',
    source: 'NFQ Summit × digital kompakt',
    byline: 'With Joël Kaczmarek, founder of digital kompakt',
    podcast: true,
    title: 'Always Say Yes: 5 Things I Wish I Knew When I Was 20',
    date: 'May 2025',
    summary: 'Recorded live at the NFQ Summit, Rich talks about his path from Vietnam to the United States and across Asia, his years at Procter & Gamble and Johnson & Johnson, building and exiting Pocari Sweat Vietnam, and the lessons he would give his younger self.',
    topics: ['Career path', 'Saying yes', 'Dependability & execution', 'Pivoting'],
    image: '/media/media-always-say-yes.jpg',
    imageAlt: 'Rich Pham in conversation with a colleague',
    url: 'https://www.youtube.com/watch?v=Zm69UsSpfqI',
    cta: 'Watch the full session',
    alt: { label: 'Listen to the podcast episode', url: 'https://digitalkompakt.de/en/podcast/rich-pham-nfq-pocari-sweat-vietnam' },
  },
  {
    kind: 'Speaking',
    source: 'Overseas Vietnamese × WisePass',
    byline: 'Guest speaker · fireside chat moderated by Lam Tran',
    speaking: true,
    title: 'The Challenges of Coming Back',
    date: '27 June 2025 · Saigon',
    summary: 'Part of a meet-up series featuring Overseas Vietnamese who returned home and made a lasting impact, Rich spoke about his journey from P&G in the United States and Johnson & Johnson in Tokyo to launching Coca-Cola’s operations in Vietnam, Danone, and building Pocari Sweat Vietnam, followed by audience Q&A.',
    topics: ['Returning to Vietnam', 'Career journey', 'Building in Vietnam', 'Q&A'],
    image: '/media/event-ov-saigon.jpg',
    imageAlt: 'Rich Pham speaking at the Overseas Vietnamese meet-up in Saigon',
    url: 'https://www.wisepass.co/brands/overseas-vietnamese-saigon-meet-up-rich-pham',
    cta: 'View the event',
  },
  {
    kind: 'Racing team',
    source: 'Owned by Rich',
    title: 'BlackArts Racing',
    byline: 'Championship-winning Asian racing team',
    summary: 'Rich’s racing team competes in Formula 4 South East Asia from its base at Sepang International Circuit, and runs driver coaching, simulator and data work, track days and arrive-and-drive race support.',
    wins: ['2020 Asian F3 Teams & Drivers Champion', '2019 China F4 Teams & Drivers Champion', '2018 AFR Teams & Drivers Champion'],
    image: '/media/racing-cockpit.jpg',
    imageAlt: 'Rich Pham in his race car',
    url: 'https://blackartsracing.com/',
    cta: 'Visit BlackArts Racing',
  },
]

// Videos (YouTube ids). Add new ones to the list.
const VIDEOS = [
  { id: 'vLwKHDBd1YM', title: 'Boss & a Friend: Two in One', source: 'NFQ Podcast · Episode 4' },
  // YouTube title: "Phỏng vấn Rich Pham | Pitch Pitch" (2020)
  { id: 'IVOaqcj8dAg', title: 'Interview with Rich Pham', source: 'Pitch Pitch · OpenTechStack' },
]

const SHOW_MEDIA_KIT = false

export default function MediaPage() {
  // Articles not already shown elsewhere: skip the home page's 3 newest and the posts the About page features.
  const all = getAllPosts()
  const shownElsewhere = new Set([
    ...all.slice(0, 3).map((p) => p.slug),
    'how-to-find-your-competitive-edge-on-and-off-the-race-track',
    'why-every-ceo-needs-a-leadership-coach-lessons-from-the-race-track',
    'leadership-coach-insight-what-i-ve-learned-from-racing-s-biggest-challenges',
    'the-role-of-a-leadership-coach-in-turning-failure-into-a-comeback-story',
  ])
  const latest = all.filter((p) => !shownElsewhere.has(p.slug)).slice(0, 3)
  return (
    <>
      {/* Opening */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="hero-rise flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm" style={{ '--d': '0.1s' } as React.CSSProperties}>
            <span className="h-px w-10 bg-gold" aria-hidden />Media &amp; Press
          </p>
          <h1 className="hero-rise mt-4 max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-6xl" style={{ '--d': '0.2s' } as React.CSSProperties}>
            Talking leadership, <span className="text-gold">from the boardroom to the race track.</span>
          </h1>
          <p className="hero-rise mt-5 max-w-2xl text-lg text-white/80" style={{ '--d': '0.35s' } as React.CSSProperties}>
            Rich is available as a Conference Speaker, Podcast Guest, Coach for CEOs, Non-Executive Director and Sounding Board.
            For journalists, event organizers and podcast hosts, everything you need is on this page.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ '--d': '0.5s' } as React.CSSProperties}>
            <Link href="/contact?topic=media#form" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-navy transition hover:bg-gold-deep">
              Media inquiry <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
            {SHOW_MEDIA_KIT && (
              <a href="#kit" className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white ring-1 ring-white/30 transition hover:bg-white/10">
                Get the media kit
              </a>
            )}
          </div>

          <p className="mt-12 border-t border-white/15 pt-8 text-xs font-bold uppercase tracking-[0.25em] text-gold">Book Rich as</p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {ROLES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 rounded-lg bg-white/[0.05] p-4 ring-1 ring-white/10 lg:flex-col lg:gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-gold text-navy"><Icon className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="font-bold">{title}</p>
                  <p className="mt-1 text-sm text-white/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured appearances */}
      <section id="featured" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-20">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
            <span className="h-px w-10 bg-gold" aria-hidden />Featured
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Listen &amp; read</h2>
          <ul className="mt-8 space-y-5 md:mt-10 md:space-y-6">
            {FEATURES.map((f) => (
              <li key={f.url}>
                <article className="group grid overflow-hidden rounded-lg bg-navy text-white shadow-xl md:grid-cols-[300px_1fr]">
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className="relative block overflow-hidden bg-navy-deep" aria-label={`${f.cta}: ${f.title}`}>
                    <img src={f.image} alt={f.imageAlt} loading="lazy" className="aspect-[16/9] h-full w-full object-cover object-[50%_30%] transition duration-500 group-hover:scale-105 md:aspect-square" />
                    <span className="absolute inset-0 flex items-center justify-center bg-navy/50 opacity-0 transition group-hover:opacity-100">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-navy shadow-lg">
                        {f.podcast ? <Play className="ml-1 h-7 w-7 fill-navy" aria-hidden /> : <ExternalLink className="h-7 w-7" aria-hidden />}
                      </span>
                    </span>
                  </a>
                  <div className="flex flex-col p-5 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                      <span className="inline-flex items-center gap-1.5">
                        {f.podcast || f.speaking ? <Mic className="h-3.5 w-3.5" aria-hidden /> : <Flag className="h-3.5 w-3.5" aria-hidden />}{f.kind} · {f.source}
                      </span>
                      {f.date && <span className="inline-flex items-center gap-1.5 text-white/70"><Calendar className="h-3.5 w-3.5" aria-hidden />{f.date}</span>}
                      {f.language && <span className="inline-flex items-center gap-1.5 text-white/70"><Languages className="h-3.5 w-3.5" aria-hidden />{f.language}</span>}
                    </div>
                    <h3 className="mt-3 text-xl font-extrabold leading-tight sm:text-2xl md:mt-4 md:text-3xl">{f.title}</h3>
                    {f.byline && <p className="mt-1 text-sm text-white/60">{f.byline}</p>}
                    <p className="mt-3 text-[15px] leading-relaxed text-white/85 md:mt-4 md:text-base">{f.summary}</p>
                    {f.topics && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {f.topics.map((x) => <li key={x} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/85">{x}</li>)}
                      </ul>
                    )}
                    {f.wins && (
                      <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                        {f.wins.map((x) => (
                          <li key={x} className="flex items-start gap-2 rounded-md bg-white/[0.07] px-3 py-2.5 text-xs font-semibold leading-snug text-white/90">
                            <Trophy className="mt-px h-4 w-4 shrink-0 text-gold" aria-hidden />{x}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a href={f.url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-deep md:px-6 md:py-3 md:text-base">
                        {f.podcast ? <Play className="h-4 w-4 fill-navy" aria-hidden /> : <ExternalLink className="h-4 w-4" aria-hidden />}{f.cta}
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                      </a>
                      {f.alt && (
                        <a href={f.alt.url} target="_blank" rel="noopener noreferrer"
                          className="inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 font-bold text-white ring-1 ring-white/30 transition hover:bg-white/10">
                          <Headphones className="h-4 w-4 text-gold" aria-hidden />{f.alt.label}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Videos */}
      <section id="watch" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-20">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
            <span className="h-px w-10 bg-gold" aria-hidden />Watch
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Rich On Video</h2>
          <div className={`mt-10 grid gap-6 ${VIDEOS.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
            {VIDEOS.map((v) => <VideoCard key={v.id} {...v} />)}
          </div>
        </div>
      </section>

      {/* Talking points */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
            <span className="h-px w-10 bg-gold" aria-hidden />What Rich talks about
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Talking points</h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-lg bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map((c, i) => (
              <li key={c.slug}>
                <Link href={`/blog?category=${c.slug}`} className="group flex h-full flex-col bg-white p-6 transition hover:bg-navy">
                  <span className="text-sm font-extrabold text-gold-dark group-hover:text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mt-3 font-bold leading-snug text-navy group-hover:text-white">{c.name}</span>
                  <span className="mt-1 text-sm text-gray group-hover:text-white/70">{c.tagline}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Media kit (hidden for now: set SHOW_MEDIA_KIT to true to bring it back) */}
      {SHOW_MEDIA_KIT && (
      <section id="kit" className="scroll-mt-20 bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
            <span className="h-px w-10 bg-gold" aria-hidden />Media kit
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Bio and approved photos</h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-line md:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray">Short bio · 50 words</p>
                <CopyButton text={SHORT_BIO} />
              </div>
              <p className="mt-4 leading-relaxed text-ink/85">{SHORT_BIO}</p>
            </div>
            <div className="rounded-lg bg-navy p-6 text-white shadow-sm md:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Full bio · 120 words</p>
                <CopyButton text={LONG_BIO} dark />
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-white/85">{LONG_BIO}</p>
            </div>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {PHOTOS.map((p) => (
              <li key={p.src}>
                <a href={p.src} download className="group block overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-line">
                  <div className="relative overflow-hidden">
                    <img src={p.src} alt={`Rich Pham — ${p.label}`} loading="lazy" className={`${p.aspect} w-full object-cover object-top transition duration-500 group-hover:scale-105`} />
                    <span className="absolute inset-0 flex items-center justify-center bg-navy/60 opacity-0 transition group-hover:opacity-100">
                      <Download className="h-7 w-7 text-gold" aria-hidden />
                    </span>
                  </div>
                  <p className="flex items-center justify-between px-4 py-3 text-sm font-bold text-navy">
                    {p.label}<Download className="h-4 w-4 text-gold-dark" aria-hidden />
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      {/* Latest writing */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
                <span className="h-px w-10 bg-gold" aria-hidden />From the blog
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Leadership Insights</h2>
            </div>
            <Link href="/blog" className="group inline-flex items-center gap-2 font-bold text-navy hover:text-gold-dark">
              All articles <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latest.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Working on a story?</h2>
            <p className="mt-2 text-white/75">Tell us your outlet, topic and deadline, and Rich will get back to you.</p>
          </div>
          <Link href="/contact?topic=media#form" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-navy transition hover:bg-gold-deep">
            Send a media inquiry <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  )
}
