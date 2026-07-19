import { motion, useReducedMotion } from 'framer-motion'
import type { Project } from '../data/content'
import {
  chipHover,
  easeOut,
  fadeUp,
  fast,
  snappy,
  staggerFast,
  viewportOnce,
} from '../lib/motion'
import { Reveal } from './Reveal'

type WorkProps = {
  projects: Project[]
}

export function Work({ projects }: WorkProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section id="projects" className="section-dark border-t border-edge">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.32em] text-teal uppercase">
            Selected work · 2025–2026
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight font-semibold tracking-brand text-fog sm:text-5xl md:text-6xl">
            Projects I’ve built
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
            Frontend work I created from 2025 to 2026 — focused on clarity,
            beauty, and real use.
          </p>
        </Reveal>

        <motion.ul
          className="mt-14 sm:mt-16"
          variants={reduceMotion ? undefined : staggerFast}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
        >
          {projects.map((project, index) => (
            <motion.li
              key={project.title}
              variants={reduceMotion ? undefined : fadeUp}
              transition={fast}
            >
              <motion.article
                whileHover={
                  reduceMotion
                    ? undefined
                    : { backgroundColor: 'rgba(21, 30, 40, 0.6)', x: 4 }
                }
                transition={{ duration: 0.25, ease: easeOut }}
                className="group grid gap-3 border-t border-edge py-8 last:border-b sm:grid-cols-[5.5rem_1fr] sm:gap-10 sm:px-4 sm:py-11"
              >
                <span className="font-display text-3xl font-semibold text-teal/40 transition duration-300 group-hover:text-teal sm:text-4xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-2xl font-semibold tracking-brand text-fog transition duration-300 group-hover:text-sand sm:text-3xl md:text-4xl">
                      {project.title}
                    </h3>
                    <span className="text-sm text-mute">{project.year}</span>
                  </div>
                  <p className="mt-2 text-sm font-medium tracking-wide text-teal">
                    {project.role}
                  </p>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute sm:mt-4 sm:text-lg">
                    {project.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <motion.li
                        key={tech}
                        whileHover={reduceMotion ? undefined : chipHover}
                        transition={snappy}
                        className="rounded-md border border-edge bg-void/40 px-2.5 py-1 text-xs font-medium tracking-wide text-mute transition-colors hover:text-fog sm:text-sm"
                      >
                        {tech}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
