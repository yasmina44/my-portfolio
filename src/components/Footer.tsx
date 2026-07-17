import { profile } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-7 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {profile.year} {profile.name}
        </p>
        <p>Frontend Developer · React · TypeScript · Tailwind CSS</p>
      </div>
    </footer>
  )
}
