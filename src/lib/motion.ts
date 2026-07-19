import type { Transition, Variants } from 'framer-motion'

export const easeOut: Transition['ease'] = [0.22, 1, 0.36, 1]

export const fast: Transition = {
  duration: 0.45,
  ease: easeOut,
}

export const snappy: Transition = {
  duration: 0.2,
  ease: easeOut,
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
}

export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
}

export const viewportOnce = {
  once: true,
  amount: 0.2,
  margin: '0px 0px -40px 0px',
} as const

/** Shared CTA lift — use with whileHover / whileTap when motion is allowed */
export const buttonHover = { y: -2 }
export const buttonTap = { scale: 0.98 }

export const cardHover = {
  y: -4,
  borderColor: 'rgba(94, 194, 183, 0.35)',
}

export const chipHover = {
  y: -2,
  scale: 1.04,
  borderColor: 'rgba(94, 194, 183, 0.45)',
}

export const menuPanel: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.2, ease: easeOut },
  },
}
