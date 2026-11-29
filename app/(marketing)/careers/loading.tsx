/** Skeleton for /careers (hero, culture grid, job list). */
const CareersLoading = () => (
  <main aria-busy="true" aria-label="Loading careers">
    <section className="bg-radial-[ellipse_at_top] from-brand/20 via-surface/0 via-60% to-transparent px-4 pb-24 pt-36 sm:pt-45">
      <div className="mx-auto flex max-w-256 animate-pulse flex-col items-center gap-6">
        <div className="h-12 w-full max-w-160 rounded-lg bg-white/10 sm:h-24" />
        <div className="h-14 w-full max-w-140 rounded-lg bg-white/5" />
        <div className="flex gap-4">
          <div className="h-16 w-56 rounded-full bg-brand/20" />
          <div className="hidden h-16 w-56 rounded-full bg-white/10 sm:block" />
        </div>
      </div>
    </section>
    <section className="border-t border-white/5 bg-black/25 px-4 py-20 sm:px-8 lg:px-20">
      <div className="mx-auto grid max-w-280 animate-pulse gap-6 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`h-72 rounded-3xl border border-white/5 bg-surface/40 ${[1, 2, 5].includes(i) ? 'md:col-span-2' : ''}`}
          />
        ))}
      </div>
    </section>
  </main>
);

export default CareersLoading;
