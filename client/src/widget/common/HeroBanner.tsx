export default function HeroBanner() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28" id="home">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.22),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(255,252,225,0.1),transparent_28%),linear-gradient(135deg,#070706_0%,#11100d_45%,#050505_100%)]" />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-300/10 blur-3xl" />

      <div className="wrap relative z-10 grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-white/10 bg-white/4 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-amber-200/80">
            Gilded Frames Studio
          </span>

          <h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
            Visual stories framed with a premium finish.
          </h1>

          <div className="mt-6 max-w-xl text-base leading-8 text-white/62 sm:text-lg">
            A refined creative landing experience for portfolios, studios, and brands that need every first impression to feel intentional.
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <a className="rounded-full bg-amber-200 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-white" href="#work">
              Explore Work
            </a>
            <a className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-amber-200/60 hover:text-amber-100" href="#contact">
              Start a Project
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-4/5 w-full max-w-sm rounded-4xl border border-white/10 bg-white/4 p-4 shadow-2xl shadow-black/40 sm:max-w-md">
          <div className="h-full rounded-3xl border border-amber-100/15 bg-[linear-gradient(160deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02)),url('/next.svg')] bg-[length:45%,auto] bg-center bg-no-repeat" />
          <div className="absolute -bottom-6 -left-6 rounded-3xl border border-white/10 bg-neutral-950/90 px-5 py-4 shadow-xl backdrop-blur">
            <span className="block text-xs uppercase tracking-[0.24em] text-white/45">Current</span>
            <span className="mt-1 block text-lg font-semibold text-amber-100">Hero Banner</span>
          </div>
        </div>
      </div>
    </section>
  );
}
