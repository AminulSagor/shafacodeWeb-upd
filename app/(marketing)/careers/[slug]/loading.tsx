/** Skeleton for the job details and apply pages (matches JobHero + 8/4 grid). */
const JobDetailsLoading = () => (
  <main aria-busy="true" aria-label="Loading job">
    <section className="bg-radial-[ellipse_at_top] from-brand/20 via-surface/0 via-60% to-transparent px-4 pb-6 pt-32 sm:px-8 sm:pt-45 lg:px-20">
      <div className="mx-auto flex max-w-280 animate-pulse flex-col gap-5">
        <div className="h-3.5 w-64 rounded bg-white/10" />
        <div className="h-12 w-full max-w-180 rounded-lg bg-white/10 sm:h-16" />
        <div className="flex gap-4">
          <div className="h-10.5 w-28 rounded-full bg-white/10" />
          <div className="h-10.5 w-28 rounded-full bg-white/10" />
        </div>
      </div>
    </section>
    <div className="px-4 pb-24 pt-10 sm:px-8 sm:pt-14 lg:px-20">
      <div className="mx-auto grid max-w-280 animate-pulse gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-4 rounded-xl bg-panel/50 p-6 sm:p-10 lg:col-span-8">
          <div className="h-12 w-56 rounded-lg bg-white/10" />
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-4 rounded bg-white/5" style={{ width: `${100 - (i % 3) * 12}%` }} />
          ))}
        </div>
        <div className="h-64 rounded-xl bg-panel/80 lg:col-span-4" />
      </div>
    </div>
  </main>
);

export default JobDetailsLoading;
