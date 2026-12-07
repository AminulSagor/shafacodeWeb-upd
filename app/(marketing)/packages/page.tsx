import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import CtaBand from '@/components/packages/cta-band';
import PackageCard from '@/components/packages/package-card';
import PackageCompare from '@/components/packages/package-compare';
import PricingFaq from '@/components/packages/pricing-faq';
import { packages } from '@/data/packages';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Starting prices for websites, apps, SaaS platforms, and complete digital product development by ShafaCode.',
  alternates: { canonical: '/packages' },
};

/** Figma: Old Design > Pricing Page (1:1175). */
const PackagesPage = () => (
  <main className="font-heading">
    <section className="bg-radial-[ellipse_80%_80%_at_top] from-brand/35 via-brand-line/15 to-transparent px-4 pb-12 pt-36 text-center sm:px-10 sm:pt-45">
      <div className="mx-auto max-w-230">
        <h1
          data-reveal
          className="type-h1 text-white"
        >
          Need a <em className="text-brand">Budget Idea</em> Before Starting?
        </h1>
        <p
          data-reveal
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
          className="mx-auto mt-6 type-lead"
        >
          Flexible packages for websites, apps, SaaS platforms, and complete digital
          product development. Final pricing depends on features, timeline,
          integrations, and support needs.
        </p>
      </div>
    </section>

    <section aria-label="Packages" className="px-4 pb-20 sm:px-10 lg:pb-12">
      <div className="mx-auto grid max-w-md gap-12 pt-4 lg:max-w-300 lg:grid-cols-3 lg:gap-8 lg:pt-12">
        {packages.map((pkg, i) => (
          <div
            key={pkg.id}
            data-reveal
            style={{ '--reveal-delay': `${i * 120}ms` } as CSSProperties}
            className={cn(pkg.popular ? 'lg:py-4' : 'lg:pt-8')}
          >
            <PackageCard pkg={pkg} />
          </div>
        ))}
      </div>
    </section>

    <PackageCompare />
    <PricingFaq />
    <CtaBand />
  </main>
);

export default PackagesPage;
