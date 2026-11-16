import Link from 'next/link'

export function TalkCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <img src="/media/39abad_52c432b719424ea18b2808a0cc301ea4.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Let&apos;s Talk It Through</h2>
        <p className="mt-5 text-lg text-white/90">
          If you&apos;re navigating a stage where leadership decisions carry more weight than effort, a short conversation can help
          clarify whether the work makes sense. No pitch deck. No pressure. Just a thoughtful discussion.
        </p>
        <Link href="/contact" className="mt-8 inline-block rounded-full bg-gold px-8 py-3.5 font-bold text-navy hover:bg-gold-deep">
          Start the Conversation
        </Link>
      </div>
    </section>
  )
}
