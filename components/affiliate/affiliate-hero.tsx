import Link from 'next/link';
import { Button } from '@/components/ui/button';

/** Affiliate hero (Figma 1:3788). */
const AffiliateHero = () => (
  <section className="relative overflow-hidden bg-radial-[ellipse_at_top] from-brand/20 via-surface/0 via-60% to-transparent px-4 pb-16 pt-36 text-center sm:pb-20 sm:pt-45">
    <div className="mx-auto flex max-w-224 flex-col items-center">
      <h1
        data-reveal
        className="type-h1"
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
        className="mt-6 max-w-168 type-lead"
      >
        Refer software, website, app, or IoT projects to ShafaCode and earn
        commission when the project successfully starts.
      </p>
      <div data-reveal style={{ '--reveal-delay': '200ms' } as React.CSSProperties} className="mt-10">
        <Button asChild variant="brand" size="xl">
          <Link href="#join">Join as a Partner</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default AffiliateHero;
