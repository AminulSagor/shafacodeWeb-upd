import Link from 'next/link';

/** Careers hero (Figma 1:3221): centered headline, two pill CTAs, lime glow. */
const CareerHero = () => (
  <section className="relative overflow-hidden bg-radial-[ellipse_at_top] from-brand/20 via-surface/0 via-60% to-transparent px-4 pb-24 pt-36 text-center sm:pt-45">
    <div className="mx-auto max-w-256">
      <h1
        data-reveal
        className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl sm:leading-12.5"
      >
        Build Your{' '}
        <em className="bg-linear-to-r from-brand to-brand-line bg-clip-text pr-1 text-transparent">
          Future
        </em>{' '}
        With <span className="sm:block">ShafaCode.</span>
      </h1>
      <p
        data-reveal
        style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
        className="mx-auto mt-6 max-w-140 font-heading text-lg font-light leading-7 text-body/80 sm:text-xl"
      >
        Join a growing team of designers, developers, and innovators working
        on real products for real businesses.
      </p>
      <div
        data-reveal
        style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
      >
        <Link
          href="#open-positions"
          className="inline-flex w-full items-center justify-center rounded-full bg-brand px-10 py-5 text-base font-semibold uppercase tracking-wider text-brand-ink shadow-lg shadow-brand/20 transition-[transform,box-shadow] duration-300 hover:shadow-brand-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:hover:-translate-y-0.5 sm:w-auto"
        >
          View Open Positions
        </Link>
        <Link
          href="#culture"
          className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-10 py-5 text-base font-semibold uppercase tracking-wider text-white transition-colors duration-300 hover:border-brand/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:w-auto"
        >
          Discover Our Culture
        </Link>
      </div>
    </div>
  </section>
);

export default CareerHero;
