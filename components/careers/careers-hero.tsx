import Link from 'next/link';
import { Button } from '@/components/ui/button';

/** Careers hero (Figma 1:3221): centered headline, two pill CTAs, lime glow. */
const CareerHero = () => (
  <section className="relative overflow-hidden bg-radial-[ellipse_at_top] from-brand/20 via-surface/0 via-60% to-transparent px-4 pb-24 pt-36 text-center sm:pt-45">
    <div className="mx-auto max-w-256">
      <h1
        data-reveal
        className="type-h1"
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
        className="mx-auto mt-6 max-w-140 type-lead"
      >
        Join a growing team of designers, developers, and innovators working
        on real products for real businesses.
      </p>
      <div
        data-reveal
        style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
      >
        <Button asChild variant="brand" size="xl" className="w-full sm:w-auto">
          <Link href="#open-positions">View Open Positions</Link>
        </Button>
        <Button asChild variant="outline-dark" size="xl" className="w-full sm:w-auto">
          <Link href="#culture">Discover Our Culture</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default CareerHero;
