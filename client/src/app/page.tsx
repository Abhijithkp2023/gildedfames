export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <section className="w-full max-w-2xl rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-950">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Gilded Frames
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground">
          Next.js + Tailwind is ready.
        </h1>
        <p>Start building from src/app/page.tsx.</p>
      </section>
    </main>
  );
}
