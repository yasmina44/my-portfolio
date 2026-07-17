export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-svh overflow-hidden">
      <img
        src="/yasmin.png"
        alt="Yasmin Ahmed"
        className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4.25rem)] max-w-6xl flex-col justify-end px-5 pt-16 pb-14 sm:px-8 sm:pb-20">
        <p className="reveal font-display text-5xl leading-none font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Yasmin Ahmed
        </p>
        <h1 className="reveal reveal-delay-1 mt-5 max-w-xl font-display text-2xl leading-snug font-semibold text-white/95 sm:text-3xl">
          Frontend Developer · 2025
        </h1>
        <p className="reveal reveal-delay-2 mt-4 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
          I build clean, modern, and user-friendly websites using React,
          TypeScript, and Tailwind CSS.
        </p>
        <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            View My Projects
          </a>
          <a
            href="#contact"
            className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}
