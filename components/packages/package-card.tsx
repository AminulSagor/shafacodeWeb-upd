import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Package } from '@/data/packages';

/** Figma: Pricing Page > Pricing Grid cards (1:1186, 1:1269, 1:1227). */
const PackageCard = ({ pkg }: { pkg: Package }) => {
  const popular = Boolean(pkg.popular);

  return (
    <div className="relative h-full">
      {popular && (
        // Figma: 40px lime glow around the popular card
        <div
          aria-hidden
          className="absolute -inset-1 rounded-3xl bg-brand/15 blur-2xl motion-safe:animate-glow-pulse lg:scale-105"
        />
      )}
      <article
        aria-labelledby={`package-${pkg.id}`}
        className={cn(
          'group relative flex h-full flex-col rounded-2xl border bg-surface bg-linear-145 p-8 font-heading transition-[translate,border-color] duration-500 ease-out-expo motion-safe:hover:-translate-y-1 sm:p-10',
          popular
            ? 'border-brand/30 from-white/6 to-white/3 hover:border-brand/60 lg:scale-105'
            : 'border-white/10 from-white/3 to-transparent hover:border-brand/40'
        )}
      >
        {popular && (
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-6 py-1.5 text-xs font-bold uppercase leading-4 tracking-wider text-brand-ink shadow-lg shadow-brand/40">
            Most popular
          </span>
        )}

        <h2
          id={`package-${pkg.id}`}
          className={cn(
            'text-2xl font-semibold leading-8',
            popular ? 'text-white' : 'text-zinc-200'
          )}
        >
          {pkg.name}
        </h2>
        <p
          className={cn(
            'mt-2 min-h-15 text-sm leading-5',
            popular ? 'text-body/80' : 'text-body/70'
          )}
        >
          {pkg.bestFor}
        </p>

        <div className="mt-2 pt-6">
          <p
            className={cn(
              'text-xs font-semibold uppercase leading-4 tracking-widest',
              popular ? 'text-brand/70' : 'text-body/60'
            )}
          >
            Starting from
          </p>
          <p
            data-reveal="scale"
            className={cn(
              'mt-1 font-bold leading-none text-brand',
              popular ? 'text-5xl sm:text-6xl' : 'text-5xl'
            )}
          >
            {pkg.price}
          </p>
        </div>

        <ul className="mb-10 mt-10 flex flex-1 flex-col gap-5 lg:mb-20">
          {pkg.features.map((feature) => (
            <li
              key={feature}
              className={cn(
                'flex items-start gap-4 text-sm leading-5 transition-colors duration-300',
                popular ? 'text-white' : 'text-zinc-200/90 group-hover:text-zinc-100'
              )}
            >
              <Image
                src={popular ? '/packages/check-popular.svg' : '/packages/check.svg'}
                alt=""
                width={17}
                height={19}
                className="shrink-0"
              />
              {feature}
            </li>
          ))}
        </ul>

        <Button
          asChild
          variant={popular ? 'brand' : 'outline-dark'}
          size="xl"
          className={cn(
            'w-full rounded-lg tracking-wide',
            popular ? 'font-bold' : 'border-body/25 font-semibold text-zinc-200'
          )}
        >
          <Link href={`/contact?package=${pkg.id}`}>{pkg.cta}</Link>
        </Button>
      </article>
    </div>
  );
};

export default PackageCard;
