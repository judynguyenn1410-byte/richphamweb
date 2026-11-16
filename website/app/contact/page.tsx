import type { Metadata } from 'next'
import { Mic, Compass, Landmark } from 'lucide-react'
import { ContactForm } from '@/components/site/ContactForm'

export const metadata: Metadata = { title: 'Contact' }

const ways = [
  { icon: Mic, title: 'Speaking', text: 'I speak on leadership, entrepreneurship, breaking through stereotypes, and the lessons I’ve learned from building and advising businesses. Let’s talk about your audience and how I can bring value to your event.' },
  { icon: Compass, title: 'Coaching', text: 'Whether you’re a founder, executive, or emerging leader, I offer coaching that’s grounded in 30+ years of experience. Together, we’ll clarify your goals, tackle challenges, and develop a path forward that aligns with how you want to lead and grow.' },
  { icon: Landmark, title: 'Board Positions', text: 'I bring a strategic mindset, governance experience, and a deep understanding of business growth to the boardroom. Let’s explore how I can support your organization as a Non-Executive Director or Advisory Board Member.' },
]

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <img src="/media/39abad_5faeaffdcc8745eaa3c68e44646d2cc8.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_340px]">
          <div>
            <h1 className="text-5xl font-extrabold">Let&apos;s Work Together</h1>
            <p className="mt-6 text-lg text-white/90">
              Want me to speak, mentor, or help you think through your next move? Whether it&apos;s a one-on-one conversation, a company workshop,
              or sharing my story at your event, I’m here for it.
            </p>
            <p className="mt-4 text-lg font-semibold text-gold">Drop me a message, and let’s see how we can work together.</p>
          </div>
          <img src="/media/39abad_42495638983147e0b004329c48b3c8df.png" alt="Rich Pham" className="w-full rounded-lg object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-extrabold text-navy">Ways to Work with Me</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ways.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-lg border-t-4 border-gold bg-cream p-6">
              <Icon className="h-7 w-7 text-navy" aria-hidden />
              <h3 className="mt-4 text-xl font-bold text-navy">{title}</h3>
              <p className="mt-2">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="form" className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold text-navy">Anything Else?</h2>
            <p className="mt-4 text-lg">
              Have something else in mind? Whether it&apos;s collaboration, advisory work, or a project you want to explore, I’m always open to
              meaningful conversations.
            </p>
            <p className="mt-4 text-lg font-semibold">Reach out and let’s see how we can make it happen.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
