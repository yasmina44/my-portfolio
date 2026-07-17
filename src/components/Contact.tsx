import { profile } from '../data/content'

export function Contact() {
  return (
    <section id="contact" className="border-t border-navy bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-semibold tracking-[0.18em] text-warm uppercase">
          Contact · 2025
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Let’s work together
        </h2>
        <p className="mt-5 max-w-xl text-lg text-white/75">
          If you need a frontend developer for your website or product, feel
          free to send me an email. I am happy to discuss new projects and
          ideas.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            {profile.email}
          </a>
          <a
            href={profile.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-white underline decoration-white/35 underline-offset-4 transition hover:decoration-white"
          >
            {profile.company}
          </a>
        </div>
      </div>
    </section>
  )
}
