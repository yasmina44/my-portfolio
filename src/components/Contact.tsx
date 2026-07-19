import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { sendContactMessage, type ProfileData } from '../lib/api'
import { buttonHover, buttonTap, easeOut, snappy } from '../lib/motion'
import { Reveal } from './Reveal'

type ContactProps = {
  profile: ProfileData
}

type FormState = {
  name: string
  email: string
  message: string
}

const initialForm: FormState = {
  name: '',
  email: '',
  message: '',
}

export function Contact({ profile }: ContactProps) {
  const reduceMotion = useReducedMotion()
  const [form, setForm] = useState<FormState>(initialForm)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle',
  )
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('loading')
    setFeedback('')

    try {
      await sendContactMessage(form)
      setStatus('success')
      setFeedback('Message received — thank you for reaching out.')
      setForm(initialForm)
    } catch (error) {
      setStatus('error')
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Could not send message. Please try email instead.',
      )
    }
  }

  return (
    <section id="contact" className="hero-dark relative overflow-hidden border-t border-edge">
      <div className="grain absolute inset-0 opacity-[0.03]" />

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-32">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.32em] text-teal uppercase">
            Contact me
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-brand text-balance text-fog sm:text-5xl md:text-6xl lg:text-7xl">
            Contact me
          </h2>
          <p className="mt-6 text-base leading-relaxed text-mute sm:text-lg">
            I am grateful for the guidance and support I received from{' '}
            <span className="text-sand">Luul Solutions</span>, who helped me grow
            as a frontend developer. If you would like to work together or learn
            more about my projects, I would love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 max-w-xl space-y-4 rounded-2xl border border-edge bg-surface/70 p-5 backdrop-blur-sm sm:mt-12 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-left">
                <span className="mb-2 block text-sm font-medium text-mute">Name</span>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, name: event.target.value }))
                  }
                  className="field-input w-full rounded-md border border-edge bg-void px-3 py-3 text-fog outline-none placeholder:text-mute/50"
                  placeholder="Your name"
                />
              </label>

              <label className="block text-left">
                <span className="mb-2 block text-sm font-medium text-mute">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  className="field-input w-full rounded-md border border-edge bg-void px-3 py-3 text-fog outline-none placeholder:text-mute/50"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="block text-left">
              <span className="mb-2 block text-sm font-medium text-mute">Message</span>
              <textarea
                required
                name="message"
                minLength={10}
                rows={5}
                value={form.message}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    message: event.target.value,
                  }))
                }
                className="field-input w-full resize-y rounded-md border border-edge bg-void px-3 py-3 text-fog outline-none placeholder:text-mute/50"
                placeholder="Tell me about your project..."
              />
            </label>

            <motion.button
              type="submit"
              disabled={status === 'loading'}
              whileHover={
                reduceMotion || status === 'loading'
                  ? undefined
                  : { ...buttonHover, backgroundColor: '#d8b896' }
              }
              whileTap={
                reduceMotion || status === 'loading' ? undefined : buttonTap
              }
              transition={snappy}
              className="btn-press w-full rounded-md bg-teal px-6 py-3.5 text-sm font-semibold text-void disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'loading' ? 'Sending...' : 'Send message'}
            </motion.button>

            <AnimatePresence mode="wait">
              {feedback ? (
                <motion.p
                  key={feedback}
                  role="status"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25, ease: easeOut }}
                  className={`text-sm ${
                    status === 'success' ? 'text-teal' : 'text-sand'
                  }`}
                >
                  {feedback}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </form>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={reduceMotion ? undefined : buttonHover}
              whileTap={reduceMotion ? undefined : buttonTap}
              transition={snappy}
              className="btn-press rounded-md bg-fog px-6 py-3.5 text-sm font-semibold text-void shadow-glow transition-colors hover:bg-teal sm:px-7 sm:py-4"
            >
              {profile.email}
            </motion.a>
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="link-line text-sm font-semibold text-fog"
            >
              Visit Luul Solutions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
