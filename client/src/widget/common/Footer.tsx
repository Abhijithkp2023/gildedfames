const footerLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Studio", href: "#studio" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "Behance", href: "#" },
  { label: "Dribbble", href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-section-alternate py-16 text-text sm:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent to-transparent" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/60 blur-3xl" />
      <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-(--secondary-accent)/25 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.58),transparent_34%)]" />

      <div className="wrap relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-border bg-white/42 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-accent shadow-sm backdrop-blur">
              Gilded Frames
            </span>
            <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.06em] text-text sm:text-5xl lg:text-6xl">
              Let&apos;s frame your next visual story with intention.
            </h2>
            <div className="mt-6 max-w-xl text-base leading-7 text-[color-mix(in_srgb,var(--text)_72%,transparent)]">
              Premium creative direction, landing experiences, and cinematic portfolio systems for brands that care about the first impression.
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <a
              className="inline-flex w-fit rounded-full bg-text px-6 py-3 text-sm font-bold text-main-bg shadow-lg shadow-(--accent)/18 transition hover:bg-accent"
              href="#contact"
            >
              Start a Project
            </a>
            <span className="text-sm text-[color-mix(in_srgb,var(--text)_64%,transparent)]">Available for selected collaborations</span>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-border pt-8 md:grid-cols-[1fr_auto] md:items-center">
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <a
                className="text-sm font-medium text-[color-mix(in_srgb,var(--text)_72%,transparent)] transition hover:text-accent"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap gap-x-5 gap-y-3 md:justify-end">
            {socialLinks.map((item) => (
              <a
                className="text-sm font-medium text-[color-mix(in_srgb,var(--text)_58%,transparent)] transition hover:text-text"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.22em] text-accent">
          <span>© {year} Gilded Frames</span>
          <span>Designed for refined digital presence</span>
        </div>
      </div>
    </footer>
  );
}
