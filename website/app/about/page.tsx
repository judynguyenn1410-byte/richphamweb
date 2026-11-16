import type { Metadata } from 'next'
import { Globe2, Layers, Settings2, Target, Trophy, Users } from 'lucide-react'
import { PostCard } from '@/components/site/PostCard'
import { TalkCTA } from '@/components/site/TalkCTA'
import { getAllPosts } from '@/lib/content/posts'
import { buildWorldMap } from '@/lib/map/world'
import { GlobalMap } from '@/components/site/GlobalMap'
import { CountUp } from '@/components/site/CountUp'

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
  ['Entrepreneurial Spirit', <>Owner of <strong>Black Arts Racing</strong>, promoting innovation in motorsport.</>],
  ['Passion for Excellence', <>Committed to continuous improvement and team success.</>],
] as const

function Cards({ items }: { items: readonly (readonly [string, React.ReactNode])[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map(([h, b]) => (
        <div key={h} className="rounded-lg border-l-4 border-gold bg-white p-5 shadow-sm">
          <h4 className="font-bold text-navy">{h}</h4>
          <p className="mt-1">{b}</p>
        </div>
      ))}
    </div>
  )
}

export default function AboutPage() {
  const worldMap = buildWorldMap()
  const stories = ['from-zero-to-factory-how-i-brought-pocari-sweat-to-vietnam-s-fast-lane',
    'how-a-leadership-coach-can-help-you-spot-untapped-opportunities', 'how-perseverance-builds-resilient-businesses']
  const posts = getAllPosts().filter((p) => stories.includes(p.slug)).sort((a, b) => stories.indexOf(a.slug) - stories.indexOf(b.slug))

  return (
    <>
      {/* Opening */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-white to-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_420px] md:gap-16 md:py-24">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
              <span className="h-px w-10 bg-gold" aria-hidden />About Rich
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-navy sm:text-6xl">
              Leadership
              <span className="block font-serif font-semibold italic text-gold-dark">is the engine.</span>
            </h1>
            <p className="mt-5 text-lg font-bold text-navy sm:text-xl">Strategy is the plan. Implementation is the race.</p>
            <div className="mt-4 h-1 w-16 rounded-full bg-gold" aria-hidden />
            <p className="mt-6 text-[17px] leading-relaxed text-ink/85">
              My name is Rich Pham. I rose from <strong className="text-navy">entry-level roles to the C-suite</strong>, founded multiple companies, and earned
              my MBA from the <strong className="text-navy">University of Chicago Booth School of Business</strong>, joining a global network of top-tier leaders.
              I’ve experienced the full journey—failures, growth, and the hands-on work of building businesses across industries and countries.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/85">
              Now, I help C-level executives and owners do the same. Every business hits a plateau, and that’s where real experience matters. Whether
              you’re trying to get unstuck, lead more effectively, or build systems that free you to focus on the bigger picture, I bring the clarity and
              perspective to help you move forward with confidence.
            </p>
            {/* Signature */}
            <div className="mt-8">
              <p className="font-signature text-5xl leading-none text-navy sm:text-6xl" aria-hidden>Rich Pham</p>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-gray">Rich Pham</p>
            </div>
          </div>

          {/* Portrait with navy offset block */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="absolute -bottom-5 -left-5 h-full w-full rounded-2xl bg-navy" aria-hidden />
            <img src="/media/rich-about-portrait.jpg" alt="Portrait of Rich Pham"
              className="relative aspect-[4/5] w-full rounded-2xl object-cover object-[55%_top] shadow-2xl" />
          </div>
        </div>
      </section>

      {/* My Approach */}
      <section className="bg-navy text-white">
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
                  <span className="font-serif text-3xl italic text-white/20">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mt-8 text-lg font-bold leading-snug">{label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partner with */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-14">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-gray sm:text-sm">Partner with</p>
          <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-10 [--logo-scale:0.75] sm:grid-cols-4 sm:divide-x sm:divide-line sm:[--logo-scale:1]">
            {partners.map((p) => (
              <div key={p.alt} className="flex h-20 items-center justify-center px-4">
                <img src={p.src} alt={p.alt} style={{ height: `calc(${p.h}px * var(--logo-scale))` }} className="w-auto max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pocari Vietnam */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold-dark sm:text-sm">
                <span className="h-px w-10 bg-gold" aria-hidden />Case study
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">Entrepreneurial Success with Pocari Vietnam</h2>
            </div>
            <img src="/media/logo-pocari.png" alt="Pocari Sweat" className="hidden h-14 w-auto md:block" />
          </div>

          {/* Banner + headline numbers */}
          <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line">
            <img src="/media/39abad_89bb788e295c44f99441820a345851c9.jpg" alt="Pocari Sweat product line"
              className="aspect-[16/5] w-full object-cover" />
            <dl className="grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
              {[
                ['$200M+', 'company valuation'],
                ['#1', 'market share in 3 years'],
                ['250', 'employees at scale'],
                ['1 of 8', 'Pocari factories worldwide'],
              ].map(([n, l]) => (
                <div key={l} className="px-5 py-6 text-center">
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-3xl font-extrabold text-navy sm:text-4xl">{n}</dd>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gray sm:text-[13px]">{l}</p>
                </div>
              ))}
            </dl>
          </div>

          {/* The journey: 5 milestones */}
          <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-4">
            <span className="absolute bottom-2 left-[19px] top-2 w-px bg-gold/60 md:bottom-auto md:left-[10%] md:right-[10%] md:top-5 md:h-px md:w-auto" aria-hidden />
            {pocari.map(([title, body], i) => (
              <li key={title} className="relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center">
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-gold ring-4 ring-cream">
                  {i + 1}
                </span>
                <div className="md:mt-5">
                  <h3 className="font-bold text-navy">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold text-navy">Entrepreneurs&apos; Organization (EO) Vietnam</h2>
          <blockquote className="mt-4 border-l-4 border-gold pl-4 text-lg italic">
            “Leadership is about service. Community is built one contribution at a time.” <span className="not-italic">– Rich Pham</span>
          </blockquote>
          <div className="mt-6"><Cards items={eo} /></div>
        </div>
        <img src="/media/8bf47d_e0439eefa4c64f72b61608450958afab.jpg" alt="Entrepreneurs' Organization Vietnam" className="w-full rounded-lg object-cover" />
      </section>

      {/* Global experience — interactive map */}
      <section className="relative overflow-hidden bg-navy text-white">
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

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold text-navy">World-Class Racing Driver</h2>
          <div className="mt-6"><Cards items={racing} /></div>
        </div>
        <img src="/media/39abad_fc58ca1f23554d0fbcbf391fc3de20a6.jpg" alt="Rich Pham racing" className="w-full rounded-lg object-cover" />
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy">Follow My Stories</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>

      <TalkCTA />
    </>
  )
}
