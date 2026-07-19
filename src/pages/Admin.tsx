import { useEffect, useState, type FormEvent } from 'react'
import {
  clearAuthToken,
  fetchContactMessages,
  fetchCurrentUser,
  getAuthToken,
  loginAdmin,
  logoutAdmin,
  type AuthUser,
  type ContactMessage,
} from '../lib/api'

export function Admin() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [email, setEmail] = useState('admin@luulsolutions.com')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState<'loading' | 'login' | 'ready'>('loading')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const token = getAuthToken()
    if (!token) {
      setStatus('login')
      return
    }

    Promise.all([fetchCurrentUser(), fetchContactMessages()])
      .then(([currentUser, contactMessages]) => {
        setUser(currentUser)
        setMessages(contactMessages)
        setStatus('ready')
      })
      .catch(() => {
        clearAuthToken()
        setStatus('login')
      })
  }, [])

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const result = await loginAdmin({ email, password })
      const contactMessages = await fetchContactMessages()
      setUser(result.user)
      setMessages(contactMessages)
      setPassword('')
      setStatus('ready')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  function handleLogout() {
    logoutAdmin()
    setUser(null)
    setMessages([])
    setStatus('login')
  }

  if (status === 'loading') {
    return (
      <div className="hero-dark flex min-h-svh items-center justify-center px-5">
        <p className="text-sm text-mute">Checking session…</p>
      </div>
    )
  }

  if (status === 'login') {
    return (
      <div className="hero-dark relative min-h-svh overflow-hidden">
        <div className="grain absolute inset-0 opacity-[0.04]" />
        <div className="relative mx-auto flex min-h-svh max-w-md flex-col justify-center px-5 py-16">
          <p className="text-xs font-semibold tracking-[0.32em] text-teal uppercase">
            Admin
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-brand text-fog">
            Sign in
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            Protects portfolio write routes and contact message inbox.
          </p>

          <form
            onSubmit={handleLogin}
            className="mt-8 space-y-4 border border-edge bg-surface/70 p-6 backdrop-blur-sm"
          >
            <label className="block text-left">
              <span className="mb-2 block text-sm font-medium text-mute">
                Email
              </span>
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="field-input w-full rounded-md border border-edge bg-void px-3 py-3 text-fog outline-none"
              />
            </label>

            <label className="block text-left">
              <span className="mb-2 block text-sm font-medium text-mute">
                Password
              </span>
              <input
                required
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="field-input w-full rounded-md border border-edge bg-void px-3 py-3 text-fog outline-none"
                placeholder="••••••••"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="btn-press w-full rounded-md bg-teal px-6 py-3.5 text-sm font-semibold text-void disabled:opacity-70"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>

            {error ? <p className="text-sm text-sand">{error}</p> : null}
          </form>

          <a href="/" className="link-line mt-8 self-start text-sm text-mute">
            ← Back to portfolio
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="section-dark min-h-svh">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-edge pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.32em] text-teal uppercase">
              Admin
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-fog">
              {user?.name}
            </h1>
            <p className="mt-1 text-sm text-mute">{user?.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="link-line text-sm text-mute">
              Portfolio
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="btn-press rounded-md border border-edge px-4 py-2 text-sm text-fog"
            >
              Log out
            </button>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold text-fog">
            Contact messages
          </h2>
          <p className="mt-2 text-sm text-mute">
            {messages.length} message{messages.length === 1 ? '' : 's'}
          </p>

          <ul className="mt-6 space-y-4">
            {messages.length === 0 ? (
              <li className="border border-edge px-4 py-6 text-sm text-mute">
                No messages yet.
              </li>
            ) : (
              messages.map((message) => (
                <li
                  key={message._id}
                  className="border border-edge bg-surface/40 px-4 py-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium text-fog">{message.name}</p>
                    <p className="text-xs tracking-wide text-mute uppercase">
                      {message.status}
                    </p>
                  </div>
                  <a
                    href={`mailto:${message.email}`}
                    className="mt-1 block text-sm text-teal"
                  >
                    {message.email}
                  </a>
                  <p className="mt-3 text-sm leading-relaxed text-mute">
                    {message.message}
                  </p>
                  <p className="mt-3 text-xs text-mute">
                    {new Date(message.createdAt).toLocaleString()}
                  </p>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </div>
  )
}
