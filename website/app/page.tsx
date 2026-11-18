import Link from 'next/link'
import { ArrowRight, Globe2, RefreshCw, Settings2, TrendingUp } from 'lucide-react'
import { AudienceTabs } from '@/components/site/AudienceTabs'
import { CountUp } from '@/components/site/CountUp'
import { TiltCard } from '@/components/site/TiltCard'
import { PostCard } from '@/components/site/PostCard'
import { getAllPosts } from '@/lib/content/posts'
import { ParallaxBand } from '@/components/site/ParallaxBand'
import { TalkCTA } from '@/components/site/TalkCTA'
import { buildWorldMap } from '@/lib/map/world'
import { GlobalMap } from '@/components/site/GlobalMap'

export default function Home() {
  const worldMap = buildWorldMap()
  const latest = getAllPosts().slice(0, 3)
  return (
    <>
      {/* Hero — light background so it stands apart from the navy header; the headline is the first thing you see */}
      <section className="relative isolate overflow-hidden bg-white">
        {/* fine architectural grid, fading out toward the bottom (same as the About opening) */}
        <div className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(rgba(17,47,91,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(17,47,91,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden />
        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-gold/15 blur-3xl" aria-hidden />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:py-24">
          <div>
            {/* Phones: a compact profile line instead of the big photo (so photos don't stack down the page) */}
            <div className="hero-rise flex items-center gap-3 lg:hidden" style={{ '--d': '0.1s' } as React.CSSProperties}>
              <img src="/media/hero-rich.jpg" alt="Rich Pham" className="h-14 w-14 shrink-0 rounded-full object-cover object-[74%_25%] ring-2 ring-gold ring-offset-2" />
              <div>
                <p className="font-extrabold text-navy">Rich Pham</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-dark">Executive Advisor for Scaling CEOs</p>
              </div>
            </div>
            <p className="hero-rise hidden items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-gold-dark lg:flex" style={{ '--d': '0.1s' } as React.CSSProperties}>
              <span className="h-px w-10 bg-gold" aria-hidden />Executive Advisor for Scaling CEOs
            </p>
            <h1 className="mt-5 text-[2.9rem] font-black leading-[0.98] tracking-tight text-navy sm:text-7xl lg:text-[5rem]">
              <span className="hero-rise block" style={{ '--d': '0.2s' } as React.CSSProperties}>
                Work{' '}
                <span className="relative inline-block isolate">
                  <span className="draw-x absolute -inset-x-[0.08em] bottom-[0.06em] -z-10 h-[0.45em] rounded-sm bg-gold" style={{ '--d': '0.9s' } as React.CSSProperties} aria-hidden />
                  on
                </span>{' '}
                Your Business,
              </span>
              <span className="hero-rise mt-2 block text-gold-dark" style={{ '--d': '0.45s' } as React.CSSProperties}>Not in Your Business</span>
            </h1>
            <p className="hero-rise mt-7 max-w-xl text-lg leading-relaxed text-ink/80" style={{ '--d': '0.6s' } as React.CSSProperties}>
              With over <strong className="text-navy">three decades of hands-on experience</strong>, I help founders and CEOs navigate business growth,
              strengthen leadership, and make better decisions.
            </p>
            <div className="hero-rise mt-8 flex flex-wrap items-center gap-4" style={{ '--d': '0.75s' } as React.CSSProperties}>
              <Link href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-bold text-white shadow-lg shadow-navy/20 transition hover:-translate-y-0.5 hover:bg-navy-deep">
                Start the Conversation
                <ArrowRight className="h-4 w-4 text-gold transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <dl className="hero-rise mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-7" style={{ '--d': '0.9s' } as React.CSSProperties}>
              <div>
                <dt className="sr-only">Years of operating experience</dt>
                <dd className="text-4xl font-black text-navy sm:text-5xl"><CountUp to={30} suffix="+" /></dd>
                <p className="mt-1 text-sm text-gray">years of operating experience</p>
              </div>
              <div>
                <dt className="sr-only">Countries served as C-level leader</dt>
                <dd className="text-4xl font-black text-navy sm:text-5xl"><CountUp to={16} suffix="+" /></dd>
                <p className="mt-1 text-sm text-gray">countries served as C-level leaders</p>
              </div>
            </dl>
          </div>

          {/* Portrait: framed, navy block behind, gold corner (matches the About page). Large screens only. */}
          <div className="relative mx-auto hidden w-full lg:block">
            <div className="slide-in-bl absolute -bottom-5 -left-5 h-full w-full rounded-md bg-navy" style={{ '--d': '0.4s' } as React.CSSProperties} aria-hidden />
            <div className="draw-x absolute -right-3 -top-3 h-1.5 w-28 bg-gold" style={{ '--d': '1s' } as React.CSSProperties} aria-hidden />
            <div className="absolute -right-3 -top-3 h-28 w-1.5 bg-gold" aria-hidden />
            <div className="relative overflow-hidden rounded-md bg-navy shadow-2xl">
              <img src="/media/hero-rich.jpg" alt="Rich Pham at work"
                className="hero-photo aspect-[4/5] w-full object-cover object-[74%_30%]" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative scroll-mt-20 overflow-hidden bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[400px_1fr] md:gap-16 md:py-28">
          {/* Portrait with gold offset frame */}
          <div className="reveal-left relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-gold" aria-hidden />
            <TiltCard>
              <img src="/media/rich-portrait.jpg" alt="Portrait of Rich Pham"
                className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-xl md:aspect-[2/3]" />
            </TiltCard>
          </div>

          <div>
            <p className="reveal text-sm font-bold uppercase tracking-[0.2em] text-gold-deep">About</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">About Rich Pham</h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gold" aria-hidden />
            <p className="mt-6 text-lg leading-relaxed">
              I am a business leader and advisor with <strong>30+ years of operating experience</strong>, from <strong>General Manager at Fortune 100
              companies</strong> to CEO and Chairman, across <strong>16+ countries</strong> in Asia, Europe, and the Middle East. Today, I bring that
              experience to leaders as their <strong>sounding board</strong>.
            </p>

            <div className="reveal-right mt-8 grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col rounded-xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold"><TrendingUp className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 text-lg font-bold text-navy">Business Scaling</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed">I have built businesses from the ground up, leading <strong>Pocari Sweat Vietnam to #1 market share within three years</strong>. I have also experienced <strong>startup failures</strong>, and those lessons shape my counsel as much as my successes.</p>
                <Link href="/about#pocari" className="group/link mt-4 inline-flex w-fit items-center gap-2 text-sm font-bold text-navy hover:text-gold-dark">
                  Read the Pocari success story
                  <ArrowRight className="h-4 w-4 transition group-hover/link:translate-x-1" aria-hidden />
                </Link>
              </div>
              <div className="rounded-xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold"><RefreshCw className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 text-lg font-bold text-navy">Turnaround Leadership</h3>
                <p className="mt-2 text-[15px] leading-relaxed">I have led turnarounds and category-leading growth at <strong>Danone and Coca-Cola</strong>, and advised technology organizations across global markets.</p>
              </div>
            </div>

            <p className="mt-8 border-l-4 border-gold pl-5 text-lg font-semibold text-ink/90">
              Today, I work with founders, CEOs, and owners at the post-traction stage—helping them remove leadership bottlenecks, sharpen focus,
              and scale with confidence.
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-bold text-navy hover:gap-3 hover:underline">
              More about Rich <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* What I've learned */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
          <header className="reveal mx-auto max-w-3xl text-center">
            <p className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.25em] text-gold-deep sm:text-sm">
              <span className="h-px w-10 bg-gold" aria-hidden />
              Why leaders invite me in
              <span className="h-px w-10 bg-gold" aria-hidden />
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">What I’ve Learned</h2>
            <blockquote className="mx-auto mt-4 max-w-2xl">
              <p className="text-lg font-bold leading-snug text-navy sm:text-xl">
                “Businesses rarely stall because of strategy or effort. They stall when the leadership system no longer fits the company.”
              </p>
            </blockquote>
          </header>

          <div className="reveal mt-6 md:mt-8"><AudienceTabs /></div>

          {/* The common core — one slim strip */}
          <div className="reveal mt-10 rounded-2xl bg-navy px-6 py-6 text-white md:mt-12 md:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
              <div className="shrink-0 lg:w-52">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Across all three situations</p>
                <h3 className="mt-1 text-lg font-extrabold leading-snug">The work is the same at its core</h3>
              </div>
              <ol className="grid flex-1 gap-3 sm:grid-cols-3 lg:border-l lg:border-white/15 lg:pl-8">
                {['Clarify decisions', 'Build leadership confidence', 'Remove the bottlenecks that limit scale'].map((x, i) => (
                  <li key={x} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-extrabold text-navy">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-bold leading-snug">{x}</span>
                  </li>
                ))}
              </ol>
              <Link href="/contact" className="shrink-0 self-start rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-deep lg:self-auto">
                Start the Conversation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Global experience — interactive map */}
      <section id="global" className="relative scroll-mt-20 overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm">
                <span className="h-px w-10 bg-gold" aria-hidden />Global footprint
              </p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Extensive Global Experience</h2>
            </div>
            <dl className="grid grid-cols-2 gap-8 lg:gap-12">
              <div>
                <dt className="sr-only">Countries</dt>
                <dd className="text-5xl font-extrabold text-gold"><CountUp to={16} suffix="+" /></dd>
                <p className="mt-1 max-w-[14rem] text-sm text-white/75">Countries of hands-on global experience, leading and adapting across diverse markets.</p>
              </div>
              <div>
                <dt className="sr-only">Fortune 500 roles</dt>
                <dd className="text-5xl font-extrabold text-gold">4/10</dd>
                <p className="mt-1 max-w-[14rem] text-sm text-white/75">Senior leadership roles in four of the top ten Fortune 500 companies — Coca-Cola, J&amp;J, P&amp;G, and Danone.</p>
              </div>
            </dl>
          </div>

          <div className="mt-10">
            <GlobalMap data={worldMap} aside={<>
              <div className="rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10">
                <Globe2 className="h-7 w-7 text-gold" aria-hidden />
                <h3 className="mt-3 text-lg font-bold text-gold">Cultural Adaptability</h3>
                <p className="mt-1 text-white/85">Leveraged diverse cultural insights to drive global strategies.</p>
              </div>
              <div className="rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10">
                <Settings2 className="h-7 w-7 text-gold" aria-hidden />
                <h3 className="mt-3 text-lg font-bold text-gold">Operational Excellence</h3>
                <p className="mt-1 text-white/85">Enhanced performance through effective management practices.</p>
              </div>
              <p className="text-xs text-white/50">Hover or tap a country on the map to see more.</p>
            </>} />
          </div>
        </div>
      </section>

      {/* Photo band — the picture slides up as you scroll down */}
      <ParallaxBand src="/media/working-session.jpg" alt="Rich Pham in a working session with a client">
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6 md:pb-8">
            <div className="inline-block rounded-lg border-l-4 border-gold bg-navy/90 px-4 py-3 text-white shadow-lg md:px-5 md:py-4">
              <p className="text-base font-extrabold leading-tight sm:text-xl">Working sessions, not slide decks.</p>
              <p className="mt-1 text-xs text-white/85 sm:text-sm">Hands-on time on the real decisions in front of you.</p>
            </div>
          </div>
        </div>
      </ParallaxBand>

      {/* Latest from the blog */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-dark">Insights</p>
              <h2 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">Latest from the Blog</h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-gold" aria-hidden />
            </div>
            <Link href="/blog" className="group inline-flex items-center gap-2 font-bold text-navy hover:underline">
              All articles <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latest.map((p) => <div key={p.slug} className="reveal"><PostCard post={p} /></div>)}
          </div>
        </div>
      </section>

      <TalkCTA />
    </>
  )
}
