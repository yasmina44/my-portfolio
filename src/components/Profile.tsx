import { motion, useReducedMotion } from 'framer-motion'
import type { ProfileData } from '../lib/api'
import {
  buttonHover,
  buttonTap,
  chipHover,
  easeOut,
  fadeUp,
  snappy,
  staggerFast,
  viewportOnce,
} from '../lib/motion'
import { Reveal } from './Reveal'

type ProfileProps = {
  profile: ProfileData
}

export function Profile({ profile }: ProfileProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="profile"
      className="section-dark-alt relative overflow-hidden border-t border-edge"
    >
      <div className="grain absolute inset-0 opacity-[0.03]" />

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.32em] text-teal uppercase">
            Profile
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-semibold tracking-brand text-fog sm:text-5xl md:text-6xl">
            About me
          </h2>
        </Reveal>

        <div className="mt-14 grid items-start gap-12 lg:mt-16 lg:grid-cols-[280px_1fr] lg:gap-20">
          <Reveal delay={0.06} className="mx-auto w-full max-w-[240px] lg:mx-0 lg:max-w-none">
            <figure>
              <img
                src="/yasmin.png"
                alt={profile.name}
                className="aspect-[3/4] w-full rounded-xl object-cover object-[center_18%] ring-1 ring-edge"
              />
              <figcaption className="mt-4 text-center lg:text-left">
                <p className="font-display text-xl font-semibold tracking-brand text-fog">
                  {profile.name}
                </p>
                <p className="mt-1 text-sm text-mute">{profile.role}</p>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <div className="max-w-2xl space-y-4">
                {profile.about.split('\n\n').map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="text-base leading-relaxed text-mute sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="mt-10 grid gap-6 border-t border-edge pt-8 sm:grid-cols-3 sm:gap-8">
                <div>
                  <dt className="text-xs font-semibold tracking-[0.2em] text-teal/80 uppercase">
                    Company
                  </dt>
                  <dd className="mt-2 text-base text-fog">
                    <a
                      href={profile.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-line transition-colors hover:text-sand"
                    >
                      {profile.company}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-[0.2em] text-teal/80 uppercase">
                    Location
                  </dt>
                  <dd className="mt-2 text-base text-fog">{profile.location}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-[0.2em] text-teal/80 uppercase">
                    Focus
                  </dt>
                  <dd className="mt-2 text-base text-fog">{profile.year}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-10 text-xs font-semibold tracking-[0.2em] text-sand uppercase">
                Skills
              </p>
              <motion.ul
                className="mt-4 flex flex-wrap gap-2.5"
                variants={reduceMotion ? undefined : staggerFast}
                initial={reduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={viewportOnce}
              >
                {profile.skills.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={reduceMotion ? undefined : fadeUp}
                    transition={{ duration: 0.4, ease: easeOut }}
                    whileHover={reduceMotion ? undefined : chipHover}
                    className="skill-chip rounded-md border border-edge bg-void/40 px-3.5 py-2 text-sm font-medium tracking-wide text-fog/90 transition-colors duration-200"
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.a
                href={`mailto:${profile.email}`}
                whileHover={reduceMotion ? undefined : buttonHover}
                whileTap={reduceMotion ? undefined : buttonTap}
                transition={snappy}
                className="btn-press mt-9 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-semibold text-void transition-colors hover:bg-sand"
              >
                {profile.email}
              </motion.a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
