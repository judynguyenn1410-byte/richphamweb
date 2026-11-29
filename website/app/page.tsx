import Link from 'next/link'
import { ArrowRight, Globe2, RefreshCw, Settings2, TrendingUp } from 'lucide-react'
import { AudienceTabs } from '@/components/site/AudienceTabs'
import { CountUp } from '@/components/site/CountUp'
import { PostCard } from '@/components/site/PostCard'
import { getAllPosts } from '@/lib/content/posts'
import { ParallaxBand } from '@/components/site/ParallaxBand'
import { TalkCTA } from '@/components/site/TalkCTA'
import { TestimonialSpotlight } from '@/components/site/TestimonialSpotlight'
import { testimonials } from '@/lib/content/testimonials'
import { buildWorldMap } from '@/lib/map/world'
import { GlobalMap } from '@/components/site/GlobalMap'

const SHOW_WHAT_IVE_LEARNED = false

export default function Home() {
  const worldMap = buildWorldMap()
  const latest = getAllPosts().slice(0, 3)
  return (
    <>
      {/* Hero — Rich's photo fills the background; a see-through navy diagonal panel on the left carries the headline */}
      <section className="relative isolate overflow-hidden bg-navy text-white lg:bg-[#24426f] lg:flex lg:h-[calc(100svh-5rem)] lg:min-h-[520px] lg:flex-col">
        <img src="/media/hero-rich.jpg" alt="Rich Pham at work"
          className="hero-photo absolute inset-x-0 top-0 -z-20 h-[340px] w-full object-cover object-[74%_22%] md:h-[440px] lg:inset-y-auto lg:left-auto lg:right-0 lg:top-[-6%] lg:h-[114%] lg:w-auto lg:max-w-none lg:[mask-image:linear-gradient(to_right,transparent,black_28%)]" />
        {/* phones & tablets: the photo sits at the top and fades into navy, so the text starts below his face */}
        <div className="absolute inset-x-0 top-0 -z-10 h-[340px] bg-gradient-to-b from-transparent from-40% to-navy md:h-[440px] lg:hidden" aria-hidden />
        {/* larger screens: a soft cinematic fade from navy on the left into the photo */}
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#24426f]/70 from-10% via-[#24426f]/40 via-40% to-transparent to-65% lg:block" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy/90 to-transparent" aria-hidden />

        <div className="mx-auto flex max-w-6xl items-center px-4 pb-10 pt-[290px] sm:px-6 lg:max-w-none lg:px-[5vw] md:pb-12 md:pt-[390px] lg:w-full lg:flex-1 lg:pb-[3vh] lg:pt-[4vh]">
          <div className="max-w-xl lg:max-w-[62%]">
            <p className="hero-rise text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm" style={{ '--d': '0.1s' } as React.CSSProperties}>
              Executive Advisor for Scaling CEOs
            </p>
            <h1 className="mt-5 text-[2.75rem] font-black leading-[1] tracking-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.35)] sm:text-6xl lg:mt-[2vh] lg:whitespace-nowrap lg:text-[clamp(2.5rem,min(8.5vh,4.4vw),5.4rem)]">
              <span className="hero-rise block" style={{ '--d': '0.2s' } as React.CSSProperties}>Work on Your Business,</span>
              <span className="hero-rise mt-2 block" style={{ '--d': '0.35s' } as React.CSSProperties}><span className="text-metal [text-shadow:none] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">Not in Your Business.</span></span>
            </h1>
            <p className="hero-rise mt-7 max-w-lg text-lg leading-relaxed text-white/90 lg:mt-[2.5vh] lg:max-w-xl lg:text-[clamp(1rem,2.4vh,1.125rem)]" style={{ '--d': '0.5s' } as React.CSSProperties}>
              With over <strong className="text-white">three decades of hands-on experience</strong>, I help founders and CEOs navigate business growth,
              strengthen leadership, and make better decisions.
            </p>
            <Link href="/contact"
              className="hero-rise group mt-8 lg:mt-[3vh] inline-flex items-center gap-2 rounded-full bg-metal px-7 py-3.5 font-bold text-navy shadow-lg transition hover:brightness-110" style={{ '--d': '0.6s' } as React.CSSProperties}>
              Start the Conversation
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
            <dl className="hero-rise mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-white/20 pt-7 lg:mt-[3.5vh] lg:pt-[2.5vh]" style={{ '--d': '0.7s' } as React.CSSProperties}>
              <div>
                <dt className="sr-only">Years of operating experience</dt>
                <dd className="text-4xl font-black sm:text-5xl lg:text-[clamp(2rem,6vh,3rem)]"><span className="text-metal">30+</span></dd>
                <p className="mt-1 text-sm text-white/80">years of operating experience</p>
              </div>
              <div>
                <dt className="sr-only">Countries served as C-level leader</dt>
                <dd className="text-4xl font-black sm:text-5xl lg:text-[clamp(2rem,6vh,3rem)]"><span className="text-metal">16+</span></dd>
                <p className="mt-1 text-sm text-white/80">countries served as C-level leaders</p>
              </div>
            </dl>
          </div>
        </div>

        {/* Credibility strip: where Rich has worked and studied */}
        <div className="relative bg-navy/55 backdrop-blur-sm lg:shrink-0">
          <span className="bg-metal absolute inset-x-0 top-0 h-[2px]" aria-hidden />
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-7 sm:px-6 lg:max-w-none lg:px-[5vw] md:flex-row md:items-center md:gap-8 md:py-8 lg:py-[2.5vh]">
            <p className="shrink-0 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-white/65 sm:text-[11px] md:whitespace-nowrap md:text-left">GM Experienced With</p>
            <ul className="flex flex-1 flex-wrap items-center justify-center gap-y-5 [--logo-scale:0.72] sm:[--logo-scale:0.9] md:grid md:grid-cols-7 md:gap-x-5 md:[--logo-scale:1.05] lg:gap-x-8 lg:[--logo-scale:1.1]">
              {[
                ['/media/logo-booth-white.png', 'Chicago Booth', 46],
                ['/media/logo-pg-white.png', 'Procter & Gamble', 46],
                ['/media/logo-jnj-white.png', 'Johnson & Johnson', 22],
                ['/media/logo-cocacola-white.png', 'Coca-Cola', 36],
                ['/media/logo-danone-white.png', 'Danone', 38],
                ['/media/logo-pocari-white.png', 'Pocari Sweat', 44],
                ['/media/logo-gradion-white.png', 'Gradion', 30],
              ].map(([src, alt, h]) => (
                <li key={alt as string} className="flex basis-1/4 items-center justify-center px-2 md:w-full md:basis-auto md:px-0">
                  <img src={src as string} alt={alt as string} style={{ height: `calc(${h}px * var(--logo-scale))` }} className="w-auto max-w-full object-contain opacity-85" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative scroll-mt-20 overflow-hidden bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[400px_1fr] md:gap-16 md:py-28">
          {/* Portrait with gold offset frame */}
          <div className="reveal-left relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-gold" aria-hidden />
            <img src="/media/rich-portrait.jpg" alt="Portrait of Rich Pham"
              className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-xl md:aspect-[2/3]" />
          </div>

          <div>
            <p className="reveal text-sm font-bold uppercase tracking-[0.2em] text-gold-deep">About</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">About Rich Pham</h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gold" aria-hidden />
            <p className="mt-6 text-lg leading-relaxed">
              I am a business leader and advisor with <strong>30+ years of operating experience</strong>, from <strong>General Manager at Fortune 100
              companies</strong> to CEO and Chairman, across <strong>16+ countries</strong>. Today, I am a <strong>sounding board</strong> for founders
              and CEOs at the post-traction stage.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/85">
              After an <strong>MBA at Chicago Booth</strong>, I held senior leadership roles at <strong>Procter &amp; Gamble</strong>,{' '}
              <strong>Johnson &amp; Johnson</strong>, <strong>Coca-Cola</strong> and <strong>Danone</strong>, across the US, Tokyo and Vietnam. I have
              founded two companies, including <strong>Pocari Sweat Vietnam</strong>, which I built to <strong>#1 market share</strong> and a{' '}
              <strong>$200M+ valuation</strong>. Today I am an <strong>Advisor at Gradion</strong>, where I focus on strategy, people and global
              leadership.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/85">
              Off the clock, you’ll find me on the race track. I own <strong>BlackArts Racing</strong>, a championship-winning team, and have
              personally won <strong>50+ trophies</strong> behind the wheel.
            </p>

            <div className="reveal-right mt-7 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col rounded-xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <h3 className="flex items-center gap-3 font-bold text-navy">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-gold"><TrendingUp className="h-4 w-4" aria-hidden /></span>
                  Business Scaling
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed">Led <strong>Pocari Sweat Vietnam to #1 market share</strong> within three years, and learned as much from startup failures as from successes.</p>
                <Link href="/about#pocari" className="group/link mt-3 inline-flex w-fit items-center gap-2 text-sm font-bold text-navy hover:text-gold-dark">
                  Read the Pocari success story
                  <ArrowRight className="h-4 w-4 transition group-hover/link:translate-x-1" aria-hidden />
                </Link>
              </div>
              <div className="rounded-xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <h3 className="flex items-center gap-3 font-bold text-navy">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-gold"><RefreshCw className="h-4 w-4" aria-hidden /></span>
                  Turnaround Leadership
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed">Led turnarounds and category-leading growth at <strong>Danone and Coca-Cola</strong>, and advised technology firms across global markets.</p>
              </div>
            </div>

            <Link href="/about" className="mt-7 inline-flex items-center gap-2 font-bold text-navy hover:gap-3 hover:underline">
              More about Rich <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Rich's motto: a full-width quote band between the bio and the testimonials */}
      <section className="relative overflow-hidden bg-navy text-white">
        <span className="bg-metal absolute inset-x-0 top-0 h-[2px]" aria-hidden />
        <span className="pointer-events-none absolute -left-6 -top-16 select-none font-serif text-[16rem] leading-none text-gold/10 sm:text-[22rem]" aria-hidden>“</span>
        <figure className="reveal relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-24">
          <blockquote>
            <p className="text-5xl font-black tracking-tight sm:text-6xl md:text-7xl">
              <span className="text-metal">Follow The Money.</span>
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
              In any business, the cash tells the truth. Where it comes from and where it goes shows what really matters.
            </p>
          </blockquote>
          <figcaption className="mt-8 flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-gold">
            <span className="h-px w-10 bg-gold" aria-hidden />Rich Pham<span className="h-px w-10 bg-gold" aria-hidden />
          </figcaption>
        </figure>
        <span className="bg-metal absolute inset-x-0 bottom-0 h-[2px]" aria-hidden />
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="reveal max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
              <span className="h-px w-10 bg-gold" aria-hidden />In their words
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Hear from Top Executives</h2>
          </div>
          <div className="reveal mt-10"><TestimonialSpotlight items={testimonials} /></div>
        </div>
      </section>

      {/* What I've learned is hidden for now (set SHOW_WHAT_IVE_LEARNED to true to bring it back) */}
      {SHOW_WHAT_IVE_LEARNED && (<>
      {/* What I've learned — white with the faint navy grid from the top of the About page, so it stands apart from the cream About above */}
      <section className="relative bg-white">
        <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(17,47,91,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(17,47,91,0.05)_1px,transparent_1px)] [background-size:56px_56px]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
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

      </>)}

      {/* Global experience — interactive map */}
      <section id="global" className="relative scroll-mt-20 overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          {/* 1. Heading: centred, one clear starting point */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm">Global footprint</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-5xl">Extensive Global Experience</h2>
            <p className="mt-4 text-lg text-white/75">What I bring to every market I work in.</p>
          </div>

          {/* 2. The two things he does worldwide: the focus of the section */}
          <div className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/15">
            <div className="text-center md:px-10">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40"><Globe2 className="h-7 w-7 text-gold" aria-hidden /></span>
              <h3 className="mt-5 text-2xl font-extrabold sm:text-3xl"><span className="text-metal">Cultural Adaptability</span></h3>
              <p className="mx-auto mt-3 max-w-sm text-lg leading-relaxed text-white/85">Leveraged diverse cultural insights to drive global strategies.</p>
            </div>
            <div className="text-center md:px-10">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40"><Settings2 className="h-7 w-7 text-gold" aria-hidden /></span>
              <h3 className="mt-5 text-2xl font-extrabold sm:text-3xl"><span className="text-metal">Operational Excellence</span></h3>
              <p className="mx-auto mt-3 max-w-sm text-lg leading-relaxed text-white/85">Enhanced performance through effective management practices.</p>
            </div>
          </div>

          {/* 3. Proof: the map, smaller and centred, with the two numbers beneath it */}
          <div className="mx-auto mt-16 max-w-4xl">
            <GlobalMap data={worldMap} />
            <p className="mt-3 text-center text-xs text-white/50">Hover or tap a country on the map to see more.</p>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 text-center">
              <div>
                <dt className="sr-only">Countries</dt>
                <dd className="text-4xl font-extrabold sm:text-5xl"><span className="text-metal"><CountUp to={16} suffix="+" /></span></dd>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm text-white/75">Countries of hands-on global experience, leading and adapting across diverse markets.</p>
              </div>
              <div>
                <dt className="sr-only">Fortune 500 roles</dt>
                <dd className="text-4xl font-extrabold sm:text-5xl"><span className="text-metal">4/10</span></dd>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm text-white/75">Senior leadership roles in four of the top ten Fortune 500 companies: Coca-Cola, J&amp;J, P&amp;G and Danone.</p>
              </div>
            </dl>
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
