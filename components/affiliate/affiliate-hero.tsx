import Link from 'next/link';

/** Affiliate hero (Figma 1:3788). */
const AffiliateHero = () => (
  <section className="relative overflow-hidden bg-radial-[ellipse_at_top] from-brand/20 via-surface/0 via-60% to-transparent px-4 pb-16 pt-36 text-center sm:pb-20 sm:pt-45">
    <div className="mx-auto flex max-w-224 flex-col items-center">
      <h1
        data-reveal
        className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl sm:leading-13"
      >
        Become a{' '}
        <em className="bg-linear-to-r from-brand to-body bg-clip-text pr-1 text-transparent">
          ShafaCode
        </em>{' '}
        Partner <span className="sm:block">and Earn From Referrals</span>
      </h1>
      <p
        data-reveal
        style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
        className="mt-6 max-w-168 font-heading text-lg font-light leading-7 text-body/80 sm:text-xl"
      >
        Refer software, website, app, or IoT projects to ShafaCode and earn
        commission when the project successfully starts.
      </p>
      <Link
        href="#join"
        data-reveal
        style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
        className="mt-10 inline-flex items-center justify-center rounded bg-brand px-8 py-4 text-sm font-medium leading-3.5 tracking-wide text-brand-ink shadow-lg shadow-brand/20 transition-[transform,box-shadow] duration-300 hover:shadow-brand-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:hover:-translate-y-0.5"
      >
        Join as a Partner
      </Link>
    </div>
  </section>
);

export default AffiliateHero;
