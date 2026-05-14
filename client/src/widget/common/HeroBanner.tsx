const heroCelebrationImage =
  "https://static.vecteezy.com/system/resources/thumbnails/052/880/377/small/cute-cartoon-couple-celebrating-their-wedding-day-with-floral-accents-and-a-heart-filled-background-in-a-cheerful-romantic-setting-free-vector.jpg";

export default function HeroBanner() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28 text-text" id="home">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(184,155,122,0.22),transparent_34%),radial-gradient(circle_at_82%_12%,rgba(168,178,154,0.24),transparent_30%),linear-gradient(135deg,var(--main-bg)_0%,var(--section-alternate)_52%,var(--border)_100%)]" />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-white/45 blur-3xl" />
      <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-(--accent)/20 blur-3xl" />

      <div className="wrap relative z-10 grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-border bg-white/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-accent shadow-sm backdrop-blur">
            Gilded Frames Studio
          </span>

          <h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-text sm:text-6xl lg:text-7xl">
            Visual stories framed with a premium finish.
          </h1>

          <div className="mt-6 max-w-xl text-base leading-8 text-[color-mix(in_srgb,var(--text)_72%,transparent)] sm:text-lg">
            A refined creative landing experience for portfolios, studios, and brands that need every first impression to feel intentional.
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <a className="rounded-full bg-text px-6 py-3 text-sm font-semibold text-main-bg shadow-lg shadow-(--accent)/20 transition hover:bg-accent" href="#work">
              Explore Work
            </a>
            <a className="rounded-full border border-border bg-white/35 px-6 py-3 text-sm font-semibold text-text transition hover:border-accent hover:bg-white/60" href="#contact">
              Start a Project
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-4/5 w-full max-w-sm rounded-4xl border border-border bg-white/45 p-4 shadow-2xl shadow-(--accent)/20 backdrop-blur sm:max-w-md">
          <div className="grid h-full place-items-center overflow-hidden rounded-3xl border border-border bg-[linear-gradient(160deg,rgba(255,255,255,0.82),rgba(168,178,154,0.16))]">
            <img
              alt="Cute cartoon wedding couple celebrating with flowers and hearts"
              className="h-full w-full object-cover object-center"
              decoding="async"
              src={heroCelebrationImage}
            />
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-3xl border border-border bg-(--main-bg)/90 px-5 py-4 shadow-xl shadow-(--accent)/18 backdrop-blur">
            <span className="block text-xs uppercase tracking-[0.24em] text-accent">Current</span>
            <span className="mt-1 block text-lg font-semibold text-text">Hero Banner</span>
          </div>
        </div>
      </div>
    </section>
  );
}
