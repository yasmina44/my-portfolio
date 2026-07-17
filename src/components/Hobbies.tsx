import { hobbies } from '../data/content'

export function Hobbies() {
  return (
    <section id="hobbies" className="border-t border-line bg-cloud">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-semibold tracking-[0.18em] text-sky uppercase">
          Hobbies
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          What I Enjoy
        </h2>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          Outside of development, these are the activities that keep me
          creative, curious, and balanced.
        </p>

        <ul className="mt-12 grid gap-10 sm:grid-cols-2">
          {hobbies.map((hobby) => (
            <li key={hobby.title} className="border-t border-line pt-6">
              <h3 className="font-display text-2xl font-semibold text-ink">
                {hobby.title}
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-ink-soft">
                {hobby.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
