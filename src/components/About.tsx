import { profile, skills } from '../data/content'

export function About() {
  return (
    <section id="about" className="border-t border-line bg-mist/70">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-sky uppercase">
            About · 2025
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {profile.role} at {profile.company}
          </h2>
          <p className="mt-3 text-sm font-medium text-ink-soft">
            {profile.location}
          </p>
        </div>

        <div>
          <p className="text-lg leading-relaxed text-ink-soft">
            Hello, I am Yasmin Ahmed, a frontend developer who creates clean and
            modern websites. I work mainly with React, TypeScript, and Tailwind
            CSS to build interfaces that are easy to use and nice to look at.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            I care about good layout, responsive design, accessibility, and the
            small details that make a website feel complete and professional.
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {skills.map((skill) => (
              <li
                key={skill}
                className="border-b border-line pb-1 text-sm font-semibold text-ink"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
