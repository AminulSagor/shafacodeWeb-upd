import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Banknote } from 'lucide-react';

const PricingCta = () => {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-t border-brand/10 bg-gradient-to-b from-[#3c5a0a]/50 via-[#233210]/40 to-transparent px-4 py-28"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span
          data-reveal="scale"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs text-slate-200"
        >
          <Banknote className="h-3.5 w-3.5 text-brand" />
          Pricing
        </span>
        <h2 data-reveal className="mt-6 text-4xl font-medium sm:text-5xl">
          Need a <em className="text-brand">Budget Idea</em> Before Starting?
        </h2>
        <p
          data-reveal
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          className="mx-auto mt-6 max-w-2xl text-body"
        >
          Explore our starting packages for websites, apps, and complete digital product
          development. Final pricing depends on features, timeline, integrations, and support needs.
        </p>
        <Button
          asChild
          variant="brand"
          size="xl"
          className="group mt-10 px-8"
          data-reveal="scale"
          style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
        >
          <Link href="/packages">
            View Packages
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default PricingCta;
