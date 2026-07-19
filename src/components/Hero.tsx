import { motion, useReducedMotion } from 'framer-motion'
import type { ProfileData } from '../lib/api'
import {
  buttonHover,
  buttonTap,
  easeOut,
  fadeUp,
  snappy,
  staggerContainer,
} from '../lib/motion'

type HeroProps = {
  profile: ProfileData
}

export function Hero({ profile }: HeroProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="hero-dark relative isolate min-h-svh overflow-hidden">
      <div className="grain absolute inset-0 opacity-[0.04]" />

      <div className="relative z-10 mx-auto flex min-h-svh max-w-6xl items-center px-5 pt-28 pb-16 sm:px-8 sm:pb-20 lg:pt-20">
        <motion.div
          variants={reduceMotion ? undefined : staggerContainer}
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
          className="max-w-2xl"
        >
          <motion.p
            variants={reduceMotion ? undefined : fadeUp}
            transition={{ duration: 0.5, ease: easeOut }}
            className="text-xs font-semibold tracking-[0.32em] text-teal uppercase"
          >
            {profile.role} · {profile.year}
          </motion.p>
          <motion.h1
            variants={reduceMotion ? undefined : fadeUp}
            transition={{ duration: 0.55, ease: easeOut }}
            className="mt-5 font-display text-6xl leading-[0.92] font-semibold tracking-brand text-fog sm:text-7xl lg:text-[5.5rem]"
          >
            Yasmin
            <span className="mt-1 block text-sand italic">Ahmed</span>
          </motion.h1>
          <motion.p
            variants={reduceMotion ? undefined : fadeUp}
            transition={{ duration: 0.5, ease: easeOut }}
            className="mt-6 max-w-md text-base leading-relaxed text-mute sm:text-lg"
          >
            I craft elegant, modern interfaces with React, TypeScript, and
            Tailwind CSS — calm visuals, clear structure, beautiful details.
          </motion.p>
          <motion.div
            variants={reduceMotion ? undefined : fadeUp}
            transition={{ duration: 0.5, ease: easeOut }}
            className="mt-9 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={reduceMotion ? undefined : buttonHover}
              whileTap={reduceMotion ? undefined : buttonTap}
              transition={snappy}
              className="btn-press rounded-md bg-fog px-6 py-3.5 text-sm font-semibold text-void shadow-glow transition-colors hover:bg-teal"
            >
              Explore projects
            </motion.a>
            <motion.a
              href="#profile"
              whileHover={reduceMotion ? undefined : buttonHover}
              whileTap={reduceMotion ? undefined : buttonTap}
              transition={snappy}
              className="btn-press rounded-md border border-edge px-6 py-3.5 text-sm font-semibold text-fog transition-colors hover:border-teal/50 hover:text-teal"
            >
              About me
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
