const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#hobbies', label: 'Hobbies' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="shrink-0 font-display text-lg font-semibold tracking-tight text-white"
        >
          Yasmin Ahmed
        </a>
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#projects"
            className="text-sm font-medium text-white/80 transition hover:text-white lg:hidden"
          >
            Projects
          </a>
          <a
            href="#hobbies"
            className="text-sm font-medium text-white/80 transition hover:text-white lg:hidden"
          >
            Hobbies
          </a>
          <a
            href="#contact"
            className="rounded-md bg-white px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  )
}
