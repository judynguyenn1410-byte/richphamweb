import type { Metadata } from 'next'
import { PostCard } from '@/components/site/PostCard'
import { TalkCTA } from '@/components/site/TalkCTA'
import { getAllPosts } from '@/lib/content/posts'

export const metadata: Metadata = { title: 'About' }

const approach = ['Strategic Expertise', 'Industry Versatility', 'Proven Results', 'Collaborative Approach']
const partners = [
  { src: '/media/fb347a_68290b256c2d468f881645d4f23956b5.png', alt: 'Coca-Cola' },
  { src: '/media/fb347a_381e1b73c46a47df9dd120ab051256cd.png', alt: 'Pocari Sweat' },
  { src: '/media/fb347a_6bf54eda995545da8a9d0c355999106c.png', alt: 'NFQ' },
  { src: '/media/fb347a_e1a59e91dd5546c48f7adcb42301762c.png', alt: 'Johnson & Johnson' },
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
            <div className="absolute -right-3 top-6 rounded-xl bg-white px-4 py-3 shadow-lg sm:-right-6">
              <p className="text-2xl font-extrabold leading-none text-navy">30+</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-gray">years operating</p>
            </div>
            <div className="absolute -bottom-9 right-4 rounded-xl bg-gold px-4 py-3 shadow-lg">
              <p className="text-sm font-extrabold leading-tight text-navy">MBA, Chicago Booth</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-extrabold text-navy">My Approach</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-4">
          {approach.map((a) => <li key={a} className="rounded-md bg-cream px-4 py-4 text-center font-bold text-navy">{a}</li>)}
        </ul>
        <h2 className="mt-14 text-2xl font-extrabold text-navy">Partner with</h2>
        <div className="mt-6 grid grid-cols-2 items-center gap-8 sm:grid-cols-4">
          {partners.map((p) => <img key={p.alt} src={p.src} alt={p.alt} className="mx-auto max-h-16 w-auto object-contain" />)}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <img src="/media/39abad_89bb788e295c44f99441820a345851c9.jpg" alt="Pocari Sweat Vietnam" className="w-full rounded-lg object-cover" />
          <div>
            <h2 className="text-3xl font-extrabold text-navy">Entrepreneurial Success with Pocari Vietnam</h2>
            <div className="mt-6"><Cards items={pocari} /></div>
          </div>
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

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <img src="/media/39abad_ab2975484c9f41249a5024652cd4f1d4.png" alt="Map of countries" className="w-full" />
          <div>
            <h2 className="text-3xl font-extrabold">Extensive Global Experience</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div><p className="text-5xl font-extrabold text-gold">11+</p><p className="mt-2">Countries of hands-on global experience, leading and adapting across diverse markets.</p></div>
              <div><p className="text-5xl font-extrabold text-gold">4/10</p><p className="mt-2">Senior leadership roles in four of the top ten Fortune 500 companies — Coca-Cola, J&amp;J, P&amp;G, and Danone.</p></div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div><h3 className="font-bold text-gold">Cultural Adaptability</h3><p>Leveraged diverse cultural insights to drive global strategies.</p></div>
              <div><h3 className="font-bold text-gold">Operational Excellence</h3><p>Enhanced performance through effective management practices.</p></div>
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
