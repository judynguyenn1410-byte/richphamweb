import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Award, BookOpen, Flag, Globe2, HeartHandshake, Layers, Quote, Settings2, Target, TrendingUp, Trophy, Users } from 'lucide-react'
import { PostCard } from '@/components/site/PostCard'
import { TalkCTA } from '@/components/site/TalkCTA'
import { getAllPosts } from '@/lib/content/posts'
import { buildWorldMap } from '@/lib/map/world'
import { GlobalMap } from '@/components/site/GlobalMap'
import { CountUp } from '@/components/site/CountUp'
import { PointerVars } from '@/components/site/PointerVars'
import { JourneyTrack } from '@/components/site/JourneyTrack'
import { PocariBanner } from '@/components/site/PocariBanner'
import { TestimonialSpotlight } from '@/components/site/TestimonialSpotlight'
import { testimonials } from '@/lib/content/testimonials'

export const metadata: Metadata = { title: 'About' }

const approach = [
  { label: 'Strategic Expertise', icon: Target },
  { label: 'Industry Versatility', icon: Layers },
  { label: 'Proven Results', icon: Trophy },
  { label: 'Collaborative Approach', icon: Users },
]
// Logos are trimmed to their edges; heights are set so each logo covers about the same area
// (wide logos get shorter, compact ones taller) and none looks bigger than the others.
const partners = [
  { src: '/media/logo-cocacola.png', alt: 'Coca-Cola', h: 53 },
  { src: '/media/logo-pocari.png', alt: 'Pocari Sweat', h: 72 },
  { src: '/media/logo-gradion.png', alt: 'Gradion', h: 46 },
  { src: '/media/logo-jnj.png', alt: 'Johnson & Johnson', h: 40 },
]
const pocari = [
  ['Founding Vision', <>Established Pocari Vietnam, a leading venture in the market.</>],
  ['Leadership Excellence', <>Guided the company through strategic milestones and challenges.</>],
  ['Impressive Growth', <>Scaled the company to a valuation exceeding <strong>$200 million USD</strong>.</>],
  ['Major Milestone', <>Key contributor to launching Vietnam’s Pocari factory, <strong>one of eight worldwide</strong>.</>],
  ['Successful Exit', <>Achieved a lucrative exit, demonstrating strong business acumen.</>],
] as const
const eo = [
  ['Founding Member', 'President, board member, and regional roles to support continued growth every year.'],
  ['Presidential Role', 'Served as President, driving the organization’s mission and initiatives.'],
  ['Community Building', 'Fostered a vibrant network of entrepreneurs and business leaders.'],
  ['Supportive Initiatives', 'Implemented programs to support startups and mentorship opportunities.'],
] as const
const racing = [
  ['Racing Achievements', <>Secured more than <strong>45 podium finishes</strong>.</>],
  ['Global Competitions', <>Competed on <strong>three continents</strong>, showcasing adaptability.</>],
  ['Entrepreneurial Spirit', <>Owner of <strong>BlackArts Racing</strong>, promoting innovation in motorsport.</>],
  ['Passion for Excellence', <>Committed to continuous improvement and team success.</>],
] as const


export default function AboutPage() {
  const worldMap = buildWorldMap()
  // Personal stories (racing, comebacks) — chosen so they never repeat the home page's "Latest from the Blog" (the 3 newest posts).
  const all = getAllPosts()
  const onHome = new Set(all.slice(0, 3).map((p) => p.slug))
  const stories = [
    // (the racing section above already links to 'how-to-find-your-competitive-edge…', so it isn't repeated here)
    'why-every-ceo-needs-a-leadership-coach-lessons-from-the-race-track',
    'leadership-coach-insight-what-i-ve-learned-from-racing-s-biggest-challenges',
    'the-role-of-a-leadership-coach-in-turning-failure-into-a-comeback-story',
  ]
  const picked = all.filter((p) => stories.includes(p.slug) && !onHome.has(p.slug)).sort((a, b) => stories.indexOf(a.slug) - stories.indexOf(b.slug))
  // top up with other posts not on the home page if any chosen story is missing
  const posts = [...picked, ...all.filter((p) => !onHome.has(p.slug) && !stories.includes(p.slug))].slice(0, 3)

  return (
    <>
      {/* Opening */}
      <section className="group/hero relative overflow-hidden bg-white">
        {/* fine architectural grid, fading out toward the bottom */}
        <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(17,47,91,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(17,47,91,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
        <PointerVars />
        {/* soft gold light that follows the mouse */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-data-[pointer=on]/hero:opacity-100"
          style={{ background: 'radial-gradient(520px circle at var(--mx) var(--my), rgba(244,212,98,0.12), transparent 60%)' }} aria-hidden />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1fr_400px] md:gap-16 md:py-20">
          <div>
            <p className="hero-rise flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm" style={{ '--d': '0.1s' } as React.CSSProperties}>
              <span className="h-px w-10 bg-gold" aria-hidden />About Rich
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-navy sm:text-6xl">
              <span className="hero-rise block" style={{ '--d': '0.2s' } as React.CSSProperties}>Leadership</span>
              <span className="hero-rise block text-gold-dark" style={{ '--d': '0.4s' } as React.CSSProperties}>is the engine.</span>
            </h1>
            <p className="hero-rise mt-5 text-lg font-bold text-navy sm:text-xl" style={{ '--d': '0.6s' } as React.CSSProperties}>Strategy is the plan. Implementation is the race.</p>
            <p className="hero-rise mt-4 max-w-xl text-[17px] leading-relaxed text-ink/85" style={{ '--d': '0.75s' } as React.CSSProperties}>
              I’ve experienced the full journey—failures, growth, and the hands-on work of building businesses across industries and countries.
              Now I help C-level executives and owners get unstuck, lead more effectively, and build systems that free them to focus on the bigger picture.
            </p>
            <div className="hero-rise mt-7" style={{ '--d': '0.9s' } as React.CSSProperties}>
              <JourneyTrack />
            </div>
            {/* Signature writes itself, then a gold stroke underlines it */}
            <div className="mt-8 inline-block">
              <p className="write-on pr-4 font-signature text-5xl leading-none text-navy sm:text-6xl" style={{ '--d': '1.4s' } as React.CSSProperties}>Rich Pham</p>
              <div className="draw-x mt-1 h-[2px] w-3/4 rounded-full bg-gradient-to-r from-gold to-transparent" style={{ '--d': '3s' } as React.CSSProperties} aria-hidden />
            </div>
          </div>

          {/* Portrait: clean rectangle, solid navy block behind, gold corner accent */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="slide-in-bl absolute -bottom-5 -left-5 h-full w-full rounded-md bg-navy" style={{ '--d': '0.5s' } as React.CSSProperties} aria-hidden />
            <div className="draw-x absolute -right-3 -top-3 h-1.5 w-28 bg-gold" style={{ '--d': '1s' } as React.CSSProperties} aria-hidden />
            <div className="absolute -right-3 -top-3 h-28 w-1.5 bg-gold" aria-hidden />
            <div className="relative overflow-hidden rounded-md bg-navy shadow-2xl">
              <img src="/media/rich-about-slate.jpg" alt="Portrait of Rich Pham" style={{ '--d': '0.2s' } as React.CSSProperties}
                className="wipe-up aspect-[4/5] w-full object-cover object-[55%_20%]" />
            </div>
          </div>
        </div>

        {/* Partnered with — part of the introduction, just under it */}
        <div className="hero-rise relative mx-auto max-w-6xl px-4 pb-12 sm:px-6 md:pb-16" style={{ '--d': '1.1s' } as React.CSSProperties}>
          <div className="flex flex-col gap-6 rounded-lg bg-white/90 px-6 py-6 shadow-sm ring-1 ring-line backdrop-blur md:flex-row md:items-center md:gap-10 md:px-8">
            <div className="shrink-0 md:w-36">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray">Partnered with</p>
            </div>
            <ul className="grid flex-1 grid-cols-2 items-center gap-x-6 gap-y-6 [--logo-scale:0.7] sm:grid-cols-4 sm:[--logo-scale:0.85] md:border-l md:border-line md:pl-10">
              {partners.map((p) => (
                <li key={p.alt} className="flex h-16 items-center justify-center">
                  <img src={p.src} alt={p.alt} style={{ height: `calc(${p.h}px * var(--logo-scale))` }}
                    className="w-auto max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick-jump bar */}
        <nav aria-label="On this page" className="hero-rise border-t border-gold/30 bg-white/60 backdrop-blur" style={{ '--d': '1.2s' } as React.CSSProperties}>
          <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-4 sm:px-6">
            <span className="mr-2 shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-gray">Explore</span>
            {[
              ['testimonials', 'Testimonials', Quote],
              ['approach', 'My Approach', Target],
              ['pocari', 'Pocari Vietnam', TrendingUp],
              ['eo', 'EO Vietnam', HeartHandshake],
              ['global', 'Global Footprint', Globe2],
              ['racing', 'Racing', Flag],
              ['stories', 'Stories', BookOpen],
            ].map(([id, label, Icon]) => {
              const I = Icon as typeof Target
              return (
                <a key={id as string} href={`#${id}`}
                  className="group flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm ring-1 ring-line transition hover:-translate-y-0.5 hover:bg-navy hover:text-white hover:shadow-md">
                  <I className="h-4 w-4 text-gold-dark transition group-hover:text-gold" aria-hidden />
                  {label as string}
                </a>
              )
            })}
          </div>
        </nav>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="scroll-mt-20 bg-cream">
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

      {/* My Approach */}
      <section id="approach" className="scroll-mt-20 bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="text-center">
            <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm">
              <span className="h-px w-10 bg-gold" aria-hidden />How I work<span className="h-px w-10 bg-gold" aria-hidden />
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">My Approach</h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map(({ label, icon: Icon }, i) => (
              <li key={label}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-gold/60 hover:bg-white/[0.08]">
                <span className="absolute inset-x-0 top-0 h-1 bg-gold opacity-0 transition group-hover:opacity-100" aria-hidden />
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="text-3xl font-black text-white/15">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mt-8 text-lg font-bold leading-snug">{label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pocari Vietnam */}
      <section id="pocari" className="scroll-mt-20 bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
                <span className="h-px w-10 bg-gold" aria-hidden />Case study
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Entrepreneurial Success with Pocari Vietnam</h2>
            </div>
          </div>

          {/* Banner + headline numbers */}
          <div className="mt-10 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-line">
            <PocariBanner src="/media/39abad_89bb788e295c44f99441820a345851c9.jpg" alt="Pocari Sweat product line" />
            <dl className="grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
              {[
                [<>$<CountUp to={200} />M+</>, 'company valuation'],
                ['#1', 'market share in 3 years'],
                [<CountUp key="e" to={250} />, 'employees at scale'],
                ['1 of 8', 'Pocari factories worldwide'],
              ].map(([n, l]) => (
                <div key={l as string} className="group relative px-5 py-6 text-center transition hover:bg-cream">
                  <span className="absolute inset-x-6 top-0 h-[3px] origin-center scale-x-0 rounded-full bg-gold transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-3xl font-extrabold tabular-nums text-navy transition group-hover:-translate-y-0.5 sm:text-4xl">{n}</dd>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gray sm:text-[13px]">{l}</p>
                </div>
              ))}
            </dl>
          </div>

          {/* The journey: 5 milestones along a gold line that fills as you scroll */}
          <ol className="relative mt-14 grid gap-5 md:grid-cols-5 md:gap-4">
            <span className="absolute bottom-6 left-[19px] top-6 w-[2px] bg-gold/25 md:bottom-auto md:left-[10%] md:right-[10%] md:top-5 md:h-[2px] md:w-auto" aria-hidden />
            <span className="line-fill-y absolute bottom-6 left-[19px] top-6 w-[2px] bg-gold md:hidden" aria-hidden />
            <span className="line-fill absolute left-[10%] right-[10%] top-5 hidden h-[2px] bg-gold md:block" aria-hidden />
            {pocari.map(([title, body], i) => (
              <li key={title} className="group relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center">
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-gold ring-4 ring-cream transition duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-navy">
                  {i + 1}
                </span>
                <div className="flex-1 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:ring-gold/60 md:mt-5 md:w-full">
                  <h3 className="font-bold text-navy">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EO Vietnam */}
      <section id="eo" className="scroll-mt-20 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Photo with the quote laid over it */}
          <figure className="relative">
            <img src="/media/8bf47d_e0439eefa4c64f72b61608450958afab.jpg" alt="Members of Entrepreneurs' Organization Vietnam"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
            <blockquote className="relative -mt-16 ml-4 mr-4 rounded-2xl bg-navy p-6 text-white shadow-2xl sm:ml-8 sm:mr-12 md:p-7">
              <Quote className="h-6 w-6 text-gold" aria-hidden />
              <p className="mt-3 text-xl font-bold leading-snug md:text-2xl">
                “Leadership is about service. Community is built one contribution at a time.”
              </p>
              <footer className="mt-3 text-sm font-semibold text-gold">— Rich Pham</footer>
            </blockquote>
          </figure>

          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
              <span className="h-px w-10 bg-gold" aria-hidden />Giving back
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Entrepreneurs&apos; Organization (EO) Vietnam</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {eo.map(([title, body], i) => {
                const Icon = [Flag, Award, Users, HeartHandshake][i] ?? Flag
                return (
                  <li key={title} className="group flex gap-5 py-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-navy ring-1 ring-gold/50 transition group-hover:bg-gold">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-bold text-navy">{title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{body}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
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
                <dd className="text-5xl font-extrabold text-gold"><CountUp to={11} suffix="+" /></dd>
                <p className="mt-1 max-w-[14rem] text-sm text-white/75">Countries of hands-on global experience, leading and adapting across diverse markets.</p>
              </div>
              <div>
                <dt className="sr-only">Fortune 500 roles</dt>
                <dd className="text-5xl font-extrabold text-gold">4/10</dd>
                <p className="mt-1 max-w-[14rem] text-sm text-white/75">Senior leadership roles in four of the top ten Fortune 500 companies — Coca-Cola, J&amp;J, P&amp;G, and Danone.</p>
              </div>
            </dl>
          </div>

          <div className="mt-10"><GlobalMap data={worldMap} /></div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-4 rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10">
              <Globe2 className="h-6 w-6 shrink-0 text-gold" aria-hidden />
              <div><h3 className="font-bold text-gold">Cultural Adaptability</h3><p className="mt-1 text-white/85">Leveraged diverse cultural insights to drive global strategies.</p></div>
            </div>
            <div className="flex gap-4 rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10">
              <Settings2 className="h-6 w-6 shrink-0 text-gold" aria-hidden />
              <div><h3 className="font-bold text-gold">Operational Excellence</h3><p className="mt-1 text-white/85">Enhanced performance through effective management practices.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Racing — dramatic, full-bleed black & white */}
      <section id="racing" className="relative isolate scroll-mt-20 overflow-hidden bg-black text-white">
        <img src="/media/racing-cockpit.jpg" alt="Rich Pham in his race car, giving a number-one sign"
          className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-[55%_40%] opacity-60 lg:w-[62%] lg:opacity-100" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/85 to-black/30 lg:via-black/70 lg:via-40% lg:to-transparent lg:to-75%" aria-hidden />
        {/* checkered-flag strip */}
        <div className="absolute inset-x-0 top-0 h-3 opacity-80 [background:repeating-conic-gradient(#fff_0_25%,#000_0_50%)_0_0/12px_12px]" aria-hidden />

        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <div className="max-w-xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm">
              <span className="h-px w-10 bg-gold" aria-hidden />Beyond the boardroom
            </p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
              World-Class <span className="text-gold">Racing Driver</span>
            </h2>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-white/15 py-6">
              <div>
                <dt className="sr-only">Podium finishes</dt>
                <dd className="text-5xl font-extrabold text-gold"><CountUp to={45} suffix="+" /></dd>
                <p className="mt-1 text-sm text-white/75">podium finishes</p>
              </div>
              <div>
                <dt className="sr-only">Continents</dt>
                <dd className="text-5xl font-extrabold text-gold"><CountUp to={3} /></dd>
                <p className="mt-1 text-sm text-white/75">continents competed on</p>
              </div>
            </dl>

            <ul className="mt-8 space-y-5">
              {racing.map(([title, body]) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-2 h-2 w-6 shrink-0 rounded-full bg-gold" aria-hidden />
                  <div><h3 className="font-bold">{title}</h3><p className="mt-0.5 text-white/80">{body}</p></div>
                </li>
              ))}
            </ul>

            <Link href="/post/how-to-find-your-competitive-edge-on-and-off-the-race-track"
              className="group mt-10 inline-flex items-center gap-2 rounded-full border border-gold px-6 py-3 font-bold text-gold transition hover:bg-gold hover:text-black">
              Business lessons from the track
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section id="stories" className="scroll-mt-20 bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy">Follow My Stories</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>

      <TalkCTA />
    </>
  )
}
