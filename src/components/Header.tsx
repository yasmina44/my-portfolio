import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useState } from 'react'
import { buttonHover, buttonTap, menuPanel, snappy } from '../lib/motion'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#hobbies', label: 'Hobbies' },
  { href: '#profile', label: 'Profile' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.button
            key="menu-overlay"
            type="button"
            aria-label="Close menu overlay"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-20 bg-void/60 backdrop-blur-sm md:hidden"
            onClick={close}
          />
        ) : null}
      </AnimatePresence>

      <header className="absolute inset-x-0 top-0 z-30">
        <div className="relative mx-auto max-w-6xl px-5 py-5 sm:px-8 sm:py-6">
          <div className="flex items-center justify-between gap-4">
            <a
              href="#top"
              onClick={close}
              className="font-display text-2xl font-semibold tracking-brand text-fog transition-colors hover:text-sand"
            >
              Yasmin Ahmed
            </a>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-8 md:flex"
            >
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="link-line text-sm font-medium tracking-wide text-mute transition hover:text-fog"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <motion.a
                href="#contact"
                whileHover={reduceMotion ? undefined : buttonHover}
                whileTap={reduceMotion ? undefined : buttonTap}
                transition={snappy}
                className="btn-press hidden rounded-md bg-teal px-4 py-2 text-sm font-semibold text-void transition-colors hover:bg-sand sm:inline-flex"
              >
                Let’s talk
              </motion.a>

              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-edge text-fog transition duration-200 hover:border-teal/50 hover:text-teal md:hidden"
                aria-expanded={open}
                aria-controls={menuId}
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((value) => !value)}
              >
                <span className="relative block h-3.5 w-5" aria-hidden="true">
                  <span
                    className={`absolute left-0 block h-0.5 w-5 bg-current transition duration-300 ${
                      open ? 'top-1.5 rotate-45' : 'top-0'
                    }`}
                  />
                  <span
                    className={`absolute top-1.5 left-0 block h-0.5 w-5 bg-current transition duration-300 ${
                      open ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-0.5 w-5 bg-current transition duration-300 ${
                      open ? 'top-1.5 -rotate-45' : 'top-3'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open ? (
              <motion.nav
                id={menuId}
                key="mobile-nav"
                aria-label="Mobile"
                variants={menuPanel}
                initial={reduceMotion ? false : 'hidden'}
                animate="visible"
                exit="exit"
                className="absolute inset-x-5 top-full z-30 mt-2 overflow-hidden rounded-xl border border-edge bg-surface/95 shadow-glow backdrop-blur-md sm:inset-x-8 md:hidden"
              >
                <ul className="flex flex-col gap-1 p-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={close}
                        className="block rounded-md px-3 py-3 text-base font-medium text-mute transition duration-200 hover:bg-elevate hover:text-fog"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-edge p-3 sm:hidden">
                  <a
                    href="#contact"
                    onClick={close}
                    className="btn-press flex w-full items-center justify-center rounded-md bg-teal px-4 py-3 text-sm font-semibold text-void transition-colors hover:bg-sand"
                  >
                    Let’s talk
                  </a>
                </div>
              </motion.nav>
            ) : null}
          </AnimatePresence>
        </div>
      </header>
    </>
  )
}
