import Link from 'next/link'
import { ArrowRight, ChevronDown, Quote, RefreshCw, TrendingUp } from 'lucide-react'
import { AudienceTabs } from '@/components/site/AudienceTabs'
import { CountUp } from '@/components/site/CountUp'
import { PointerVars } from '@/components/site/PointerVars'
import { TestimonialShowcase } from '@/components/site/TestimonialShowcase'
import { TiltCard } from '@/components/site/TiltCard'
import { PostCard } from '@/components/site/PostCard'
import { getAllPosts } from '@/lib/content/posts'
import { ParallaxBand } from '@/components/site/ParallaxBand'
import { TalkCTA } from '@/components/site/TalkCTA'

const testimonials = [
  {
    quote: <>I have known Rich for almost <strong>20+ years</strong>. He brings a very unique blend of street-smart savviness with disciplined brand and business-building concepts. His focus and calmness when the going gets tough allows him to see through issues and solution better than most people I know.</>,
    name: 'Shakir Moin', role: 'President, Coca-Cola North America', photo: '/media/39abad_927e2ba87e354a03a53032ebe03799d4.jpg',
  },
  {
    quote: <>Rich Pham has been a much-trusted colleague and friend since we first worked together at Coca-Cola. His vast experience in FMCG is now significantly enhanced by his second highly successful career in creating exponential growth while heading up startup companies from scratch. This impressive track record makes him uniquely qualified for his latest role in executive coaching.</>,
    name: 'Seán D. Shilton', role: 'Former MD Gillette multiple markets / Former Region Manager Coca-Cola', photo: '/media/fb347a_ba7b28e4ea7a4259ad1aef50fc474686.jpg',
  },
  {
    quote: <>Rich sees the big picture when others are stuck in the weeds. His strategic direction consistently brings clarity and momentum to complex challenges.</>,
    name: 'Esther Nguyen', role: 'Founder/CEO POPS Worldwide', photo: '/media/0dc0b1_3916783094c544f3b707113793dd195c.jpg',
  },
  {
    quote: <>With a strong background in management and an ability to <strong>cut through the clutter</strong>, Rich is able to bring clarity, focus and practical solutions as a way to drive business momentum.</>,
    name: 'Winnie Khor', role: 'Former Senior Director, PepsiCo Inc.', photo: '/media/39abad_83b4bfc07b7d4fb293d3e2b060d1f2f6.jpg',
  },
]

export default function Home() {
  const latest = getAllPosts().slice(0, 3)
  return (
    <>
      {/* Hero — text on solid navy (left), HD photo (right) blending into it */}
      <section className="group/hero relative isolate overflow-hidden bg-navy text-white [--px:0] [--py:0]">
        <PointerVars />
        {/* Spotlight that follows the mouse */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-data-[pointer=on]/hero:opacity-100"
          style={{ background: 'radial-gradient(500px circle at var(--mx) var(--my), rgba(244,212,98,0.12), transparent 60%)' }} aria-hidden />
        {/* Photo: on top for phones, right-hand side for larger screens */}
        <div className="relative h-[300px] overflow-hidden sm:h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
          <div className="h-full w-full transition-transform duration-300 ease-out lg:[transform:translate3d(calc(var(--px)*-14px),calc(var(--py)*-10px),0)_scale(1.05)]">
            <img src="/media/hero-rich.jpg" alt="Rich Pham at work"
              className="hero-photo h-full w-full object-cover object-[78%_30%]" />
          </div>
          {/* blend into the navy: from below on phones, from the left on large screens */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent lg:bg-gradient-to-r lg:from-navy lg:via-navy/40 lg:via-20% lg:to-transparent lg:to-55%" aria-hidden />
        </div>
        {/* subtle gold glow behind the text */}
        <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:flex lg:min-h-[640px] lg:items-center lg:py-24">
          <div className="-mt-10 max-w-xl lg:mt-0 lg:max-w-[44%]">
            <p className="hero-rise flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm" style={{ '--d': '0.1s' } as React.CSSProperties}>
              <span className="h-px w-10 bg-gold" aria-hidden />Executive Advisor for Scaling CEOs
            </p>
            <h1 className="hero-rise mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.4rem]" style={{ '--d': '0.25s' } as React.CSSProperties}>
              Work on Your Business,{' '}
              <span className="block font-serif font-semibold italic text-gold">Not in Your Business</span>
            </h1>
            <p className="hero-rise mt-6 text-lg leading-relaxed text-white/85" style={{ '--d': '0.4s' } as React.CSSProperties}>
              With over <strong className="text-white">three decades of hands-on experience</strong>, I help founders and CEOs navigate business growth,
              strengthen leadership, and make better decisions.
            </p>
            <div className="hero-rise mt-8 flex flex-wrap items-center gap-4" style={{ '--d': '0.55s' } as React.CSSProperties}>
              <Link href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-navy shadow-lg shadow-gold/20 transition hover:-translate-y-0.5 hover:bg-gold-deep">
                Start the Conversation
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <dl className="hero-rise mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-white/15 pt-8" style={{ '--d': '0.7s' } as React.CSSProperties}>
              <div>
                <dt className="sr-only">Years of operating experience</dt>
                <dd className="text-4xl font-extrabold text-gold sm:text-5xl"><CountUp to={30} suffix="+" /></dd>
                <p className="mt-1 text-sm text-white/75">years of operating experience</p>
              </div>
              <div>
                <dt className="sr-only">Countries served as C-level leader</dt>
                <dd className="text-4xl font-extrabold text-gold sm:text-5xl"><CountUp to={16} suffix="+" /></dd>
                <p className="mt-1 text-sm text-white/75">countries served as C-level leaders</p>
              </div>
            </dl>
          </div>
        </div>
        <a href="#about" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/60 hover:text-gold lg:flex">
          Scroll
          <ChevronDown className="h-5 w-5 motion-safe:animate-[nudge_1.6s_ease-in-out_infinite]" aria-hidden />
        </a>
      </section>

      {/* Moving strip of companies and milestones (all from Rich's own site) */}
      <section aria-label="Experience across" className="marquee overflow-hidden border-b border-line bg-white py-5">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {['Coca-Cola', 'Danone', 'P&G', 'Johnson & Johnson', 'Pocari Sweat Vietnam', 'Gradion', 'EO Vietnam', 'Chicago Booth MBA', '45+ racing podiums'].map((x) => (
                <li key={x} className="flex items-center whitespace-nowrap px-6 text-lg font-extrabold uppercase tracking-wider text-navy/70 sm:text-xl">
                  {x}<span className="ml-12 h-2 w-2 rotate-45 bg-gold" aria-hidden />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative scroll-mt-20 overflow-hidden bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[400px_1fr] md:gap-16 md:py-28">
          {/* Portrait with gold offset frame */}
          <div className="reveal-left relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-gold" aria-hidden />
            <TiltCard>
              <img src="/media/rich-portrait.jpg" alt="Portrait of Rich Pham"
                className="relative aspect-[2/3] w-full rounded-2xl object-cover shadow-xl" />
            </TiltCard>
            <div className="absolute -bottom-6 left-6 rounded-xl bg-navy px-5 py-4 text-white shadow-lg">
              <p className="text-3xl font-extrabold leading-none text-gold">30+</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/80">years operating</p>
            </div>
          </div>

          <div>
            <p className="reveal text-sm font-bold uppercase tracking-[0.2em] text-gold-deep">About</p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">About Rich Pham</h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gold" aria-hidden />
            <p className="mt-6 text-lg leading-relaxed">
              I am a business leader and advisor with <strong>30+ years of operating experience</strong>, having served as CEO, COO, Chairman,
              Chief of Staff, and Board-level leader across <strong>16+ countries</strong> in Asia, Europe, and the Middle East.
            </p>

            <div className="reveal-right mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold"><TrendingUp className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 text-lg font-bold text-navy">Business Scaling</h3>
                <p className="mt-2 text-[15px] leading-relaxed">I have built and scaled businesses from zero to market leadership, including growing <strong>Pocari Sweat Vietnam to #1 market share in 3 years</strong>, <strong>scaling to 250 employees</strong>, and delivering <strong>multiple 2–3× growth phases</strong>.</p>
              </div>
              <div className="rounded-xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold"><RefreshCw className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 text-lg font-bold text-navy">Turnaround Leadership</h3>
                <p className="mt-2 text-[15px] leading-relaxed">I have also led turnarounds and category-leading growth at <strong>Danone and Coca-Cola</strong>, and advised technology organizations operating across global markets.</p>
              </div>
            </div>

            <p className="mt-8 border-l-4 border-gold pl-5 text-lg italic text-ink/90">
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
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <header className="reveal mx-auto max-w-3xl text-center">
            <p className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.25em] text-gold-deep sm:text-sm">
              <span className="h-px w-10 bg-gold" aria-hidden />
              Why leaders invite me in
              <span className="h-px w-10 bg-gold" aria-hidden />
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">What I’ve Learned</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
              Over the years, I’ve learned that businesses rarely stall because of strategy or effort.
            </p>
            <blockquote className="mx-auto mt-5 max-w-3xl border-y border-gold/60 py-5">
              <p className="font-serif text-xl italic leading-snug text-navy sm:text-2xl">
                “They stall because the leadership system that created early success no longer fits the scale of the company.”
              </p>
            </blockquote>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
              That tension shows up differently depending on who is at the top.
            </p>
          </header>

          <div className="reveal mt-8 md:mt-10"><AudienceTabs /></div>

          {/* The common core — compact numbered list on phones, 3 columns on larger screens */}
          <div className="reveal mt-10 rounded-2xl bg-navy px-6 py-7 text-white md:mt-12 md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold md:text-center md:text-sm">Across all three situations</p>
            <h3 className="mt-1 text-xl font-extrabold md:mt-2 md:text-center md:text-3xl">The work is the same at its core</h3>
            <div className="relative mt-5 md:mt-10">
              {/* connector: vertical on phones, horizontal on larger screens */}
              <span className="absolute bottom-4 left-4 top-4 w-px bg-gold/40 md:hidden" aria-hidden />
              <span className="absolute left-[16.66%] right-[16.66%] top-6 hidden h-px bg-gold/40 md:block" aria-hidden />
              <ol className="relative space-y-3 md:grid md:grid-cols-3 md:gap-6 md:space-y-0">
                {['Clarify decisions', 'Build leadership confidence', 'Remove the bottlenecks that limit scale'].map((x, i) => (
                  <li key={x} className="flex items-center gap-4 md:flex-col md:text-center">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-extrabold text-navy ring-4 ring-navy md:h-12 md:w-12 md:text-lg md:ring-8">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-bold md:max-w-[14rem] md:text-lg">{x}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-6 flex flex-col gap-4 border-t border-white/15 pt-5 md:mt-10 md:flex-row md:items-center md:justify-between md:pt-8">
              <p className="text-sm text-white/85 md:text-base">If you recognize your situation here, that’s usually the right moment to start the conversation.</p>
              <Link href="/contact" className="shrink-0 self-start rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-navy hover:bg-gold-deep md:self-auto md:px-7 md:py-3 md:text-base">
                Start the Conversation
              </Link>
            </div>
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

      {/* Testimonials */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 md:pb-28 md:pt-14">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-deep">In their words</p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">Hear from Top Executives</h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gold" aria-hidden />
          </div>

          <div className="reveal mt-10"><TestimonialShowcase items={testimonials} /></div>
        </div>
      </section>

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
