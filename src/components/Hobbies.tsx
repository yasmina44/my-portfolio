import { motion, useReducedMotion } from 'framer-motion'
import type { Hobby } from '../data/content'
import {
  cardHover,
  fadeUp,
  fast,
  staggerFast,
  viewportOnce,
} from '../lib/motion'
import { Reveal } from './Reveal'

type HobbiesProps = {
  hobbies: Hobby[]
}

export function Hobbies({ hobbies }: HobbiesProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section id="hobbies" className="section-dark-alt border-t border-edge">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.32em] text-teal uppercase">
            Beyond the screen
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-semibold tracking-brand text-fog sm:text-5xl md:text-6xl">
            What inspires me
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
            Life outside coding that keeps my creativity strong and my ideas
            fresh.
          </p>
        </Reveal>

        <motion.ul
          className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6"
          variants={reduceMotion ? undefined : staggerFast}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
        >
          {hobbies.map((hobby, index) => (
            <motion.li
              key={hobby.title}
              variants={reduceMotion ? undefined : fadeUp}
              transition={fast}
              whileHover={reduceMotion ? undefined : cardHover}
              className="rounded-2xl border border-edge bg-surface/80 p-6 transition-colors duration-300 hover:bg-elevate hover:shadow-ring sm:p-8"
            >
              <span className="font-display text-sm font-semibold tracking-[0.22em] text-sand">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-brand text-fog transition duration-300 sm:text-3xl">
                {hobby.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-mute">
                {hobby.summary}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
