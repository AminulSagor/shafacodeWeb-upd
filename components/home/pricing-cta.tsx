import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { ScopeEstimator } from './scope-estimator';

const PricingCta = () => {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-t border-brand/10 bg-gradient-to-b from-[#3c5a0a]/50 via-[#233210]/40 to-transparent px-4 py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,35rem)] lg:gap-14">
        <div className="text-center lg:text-left">
          <h2 data-reveal className="type-h2">
            Need a <em className="text-brand">Budget Idea</em> Before Starting?
          </h2>
          <p
            data-reveal
            style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
            className="mx-auto mt-6 max-w-2xl text-body lg:mx-0"
          >
            Explore our starting packages for websites, apps, and complete digital product
            development. Final pricing depends on features, timeline, integrations, and support
            needs.
          </p>
          <div
            data-reveal
            style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <Button asChild variant="brand" size="xl" className="group w-full px-8 sm:w-auto">
              <Link href="/packages">
                View Packages
                <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline-dark" size="xl" className="w-full px-7 sm:w-auto">
              <Link href="/contact?type=estimate">Get a Custom Quote</Link>
            </Button>
          </div>
        </div>
        <div data-reveal="scale" style={{ '--reveal-delay': '150ms' } as React.CSSProperties}>
          <ScopeEstimator />
        </div>
      </div>
    </section>
  );
};

export default PricingCta;
