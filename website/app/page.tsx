import Link from 'next/link'
import { AudienceTabs } from '@/components/site/AudienceTabs'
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
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <img src="/media/39abad_00c68ef786854d2e95d87941c2e65f3e.jpg" alt="Rich Pham"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center] md:object-right" />
        {/* Darken only behind the text so the photo (and Rich's face) stays clear */}
        <div className="absolute inset-0 -z-10 bg-navy/55 md:bg-transparent md:bg-gradient-to-r md:from-navy/90 md:from-0% md:via-navy/60 md:via-35% md:to-transparent md:to-60%" />
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-36">
          <div className="max-w-xl">
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">Work on Your Business, Not in Your Business</h1>
            <p className="mt-6 text-lg text-white/90">
              After early success, growth depends less on effort and more on how leadership decisions are made. With over{' '}
              <strong>three decades of hands-on experience</strong>, I work with founders, CEOs, and owners navigating that shift,
              helping them move forward with clarity and confidence.
            </p>
            <Link href="/contact" className="mt-8 inline-block rounded-full bg-gold px-8 py-3.5 font-bold text-navy hover:bg-gold-deep">
              Start the Conversation
            </Link>
            <dl className="mt-12 flex gap-12">
              <div><dt className="sr-only">Years</dt><dd className="text-4xl font-extrabold text-gold">30+</dd><p className="text-sm text-white/80">years of operating experience</p></div>
              <div><dt className="sr-only">Countries</dt><dd className="text-4xl font-extrabold text-gold">16+</dd><p className="text-sm text-white/80">countries served as C-level leaders</p></div>
            </dl>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_380px]">
        <div>
          <h2 className="text-3xl font-extrabold text-navy">About Rich Pham</h2>
          <p className="mt-5 text-lg">
            I am a business leader and advisor with 30+ years of operating experience, having served as CEO, COO, Chairman, Chief of Staff,
            and Board-level leader across 16+ countries in Asia, Europe, and the Middle East.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border-l-4 border-gold bg-cream p-5">
              <h3 className="text-lg font-bold text-navy">Business Scaling</h3>
              <p className="mt-2">I have built and scaled businesses from zero to market leadership, including growing <strong>Pocari Sweat Vietnam to #1 market share in 3 years</strong>, <strong>scaling to 250 employees</strong>, and delivering <strong>multiple 2–3× growth phases</strong>.</p>
            </div>
            <div className="rounded-lg border-l-4 border-gold bg-cream p-5">
              <h3 className="text-lg font-bold text-navy">Turnaround Leadership</h3>
              <p className="mt-2">I have also led turnarounds and category-leading growth at <strong>Danone and Coca-Cola</strong>, and advised technology organizations operating across global markets.</p>
            </div>
          </div>
          <p className="mt-8 text-lg">
            Today, I work with founders, CEOs, and owners at the post-traction stage—helping them remove leadership bottlenecks, sharpen focus,
            and scale with confidence.
          </p>
        </div>
        <img src="/media/39abad_ff53a0e2992946f085958a443ad83422.jpg" alt="Rich Pham" className="aspect-[2/3] w-full rounded-lg object-cover" />
      </section>

      {/* What I've learned */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy">What I’ve Learned <span className="block text-xl font-semibold text-gray">(and Why Leaders Invite Me In)</span></h2>
          <p className="mt-5 max-w-3xl text-lg">
            Over the years, I’ve learned that businesses rarely stall because of strategy or effort. They stall because the leadership system that
            created early success no longer fits the scale of the company. That tension shows up differently depending on who is at the top.
          </p>
          <div className="mt-10"><AudienceTabs /></div>
          <div className="mt-12 rounded-lg bg-navy p-8 text-white">
            <p className="text-lg">Across all three situations, <strong className="text-gold">the work is the same at its core</strong>:</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {['Clarify decisions', 'Build leadership confidence', 'Remove the bottlenecks that limit scale'].map((x) => (
                <li key={x} className="rounded-md bg-white/10 px-4 py-3 font-semibold">{x}</li>
              ))}
            </ul>
            <p className="mt-6">
              If you recognize your situation here, that’s usually the right moment to{' '}
              <Link href="/contact" className="font-bold text-gold underline">start the conversation</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-extrabold text-navy">Hear from Top Executives</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-lg border border-line p-6">
              <blockquote className="flex-1 text-[17px] italic">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <img src={t.photo} alt={t.name} className="h-14 w-14 rounded-full object-cover" />
                <div><p className="font-bold text-navy">{t.name}</p><p className="text-sm text-gray">{t.role}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <TalkCTA />
    </>
  )
}
