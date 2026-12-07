import Link from 'next/link';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { packageComparison } from '@/data/pricing';
import { packages, type PackageId } from '@/data/packages';
import { cn } from '@/lib/utils';

/** Short column names, in the order of the package cards (and of packageComparison values). */
const short: Record<PackageId, string> = { basic: 'Basic', 'app-web': 'App + Website', premium: 'Premium' };
const columns = packages.map((p) => short[p.id]);
const popular = packages.findIndex((p) => p.popular);

function Cell({ value }: { value: string | boolean }) {
  if (value === true)
    return (
      <>
        <Check className="mx-auto size-4 text-brand" strokeWidth={2.5} aria-hidden />
        <span className="sr-only">Included</span>
      </>
    );
  if (value === false)
    return (
      <>
        <Minus className="mx-auto size-4 text-white/30" aria-hidden />
        <span className="sr-only">Not included</span>
      </>
    );
  return <>{value}</>;
}

/** "What's included in each package": the comparison table under the package cards. */
const PackageCompare = () => (
  <section aria-labelledby="compare-title" className="px-4 pb-20 pt-8 sm:px-10 lg:pb-24 lg:pt-16">
    <div className="mx-auto max-w-300">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="compare-title" data-reveal className="type-h2 text-white">
          What&apos;s <em className="text-brand">Included</em> in Each Package
        </h2>
        <p
          data-reveal
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          className="mx-auto mt-5 max-w-xl text-body"
        >
          Every package includes a project lead, weekly updates, and full source code ownership.
        </p>
      </div>

      <div
        role="region"
        tabIndex={0}
        aria-label="Package comparison table"
        data-reveal
        className="relative mt-12 overflow-x-auto rounded-2xl border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
      >
        <table className="w-full min-w-160 border-separate border-spacing-0 text-sm">
          <caption className="sr-only">
            Features included in the Basic, App + Website and Premium packages
          </caption>
          <thead>
            <tr className="bg-panel">
              <th
                scope="col"
                className="sticky left-0 z-1 bg-panel px-5 py-4 text-left text-[11px] font-medium uppercase tracking-widest text-body/70"
              >
                Feature
              </th>
              {columns.map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={cn(
                    'px-5 py-4 text-center text-[11px] font-medium uppercase tracking-widest text-body/70',
                    i === popular && 'bg-brand/10 text-brand'
                  )}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {packageComparison.map((row) => (
              <tr key={row.feature}>
                {/* Borders on the cells: with border-collapse a sticky cell loses its line while scrolling. */}
                <th
                  scope="row"
                  className="sticky left-0 z-1 border-t border-white/10 bg-surface px-5 py-4 text-left font-medium text-white"
                >
                  {row.feature}
                </th>
                {row.values.map((v, i) => (
                  <td
                    key={i}
                    className={cn(
                      'border-t border-white/10 px-5 py-4 text-center text-body',
                      i === popular && 'bg-brand/6 text-white'
                    )}
                  >
                    <Cell value={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        data-reveal
        data-spotlight
        className="relative mt-6 flex flex-col items-start gap-5 rounded-2xl border border-white/10 bg-panel p-6 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h3 className="text-lg font-medium text-white">Need a dedicated team or something bigger?</h3>
          <p className="mt-1.5 text-sm text-body">
            Monthly product teams for SaaS and platforms, with a named lead and sprint reviews.
          </p>
        </div>
        <Button asChild variant="outline-dark" size="lg" className="group h-11 shrink-0 px-5">
          <Link href="/contact?package=premium">
            Talk to Us About a Team
            <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </div>
  </section>
);

export default PackageCompare;
