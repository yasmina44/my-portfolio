import type { ProfileData } from '../lib/api'
import { Reveal } from './Reveal'

const footerLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#hobbies', label: 'Hobbies' },
  { href: '#profile', label: 'Profile' },
  { href: '#contact', label: 'Contact' },
]

type FooterProps = {
  profile: ProfileData
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-edge bg-void">
      <Reveal className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold tracking-brand text-fog">
              {profile.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-mute">
              Frontend developer · {profile.year}. Supported by Luul Solutions.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-line text-sm font-medium text-mute transition hover:text-fog"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="link-line text-sm font-medium text-mute transition hover:text-fog"
            >
              Luul Solutions
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-edge pt-6 text-sm text-mute sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {profile.year} {profile.name}. All rights reserved.
          </p>
          <p>React · TypeScript · Tailwind CSS</p>
        </div>
      </Reveal>
    </footer>
  )
}
