import { projects } from '../data/content'

export function Work() {
  return (
    <section id="projects" className="border-t border-line bg-cloud">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-semibold tracking-[0.18em] text-sky uppercase">
          Projects · 2025
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Selected Projects
        </h2>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          Here are some of the frontend projects I have worked on. Each one
          focuses on clarity, usability, and modern design.
        </p>

        <ul className="mt-12 divide-y divide-line border-y border-line">
          {projects.map((project, index) => (
            <li key={project.title} className="py-8 sm:py-10">
              <div className="grid gap-3 sm:grid-cols-[5rem_1fr] sm:gap-8">
                <span className="pt-1 text-sm font-medium text-ink-soft">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                      {project.title}
                    </h3>
                    <span className="text-sm text-ink-soft">
                      {project.year} · {project.role}
                    </span>
                  </div>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
                    {project.summary}
                  </p>
                  <p className="mt-4 text-sm font-medium text-navy/80">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
