import Link from 'next/link';
import { ArrowRight, Fingerprint, MousePointer2, Tag, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { trustedBrands } from '@/data/home';

// Floating icons sit in the gutters beside the text column (positions are
// relative to that column), so they can never cover the headline.
const floaters = [
  { Icon: Zap, className: '-left-24 top-[6%] size-16', delay: '0s' },
  { Icon: Fingerprint, className: '-left-16 top-[50%] size-12', delay: '-2s' },
  { Icon: Tag, className: '-left-20 top-[82%] size-14', delay: '-4s' },
];

const HeroSection = () => {
  return (
    // The hero and the client strip fill the first screen together, so the
    // next section starts below the fold; the hero grows on short screens.
    <div className="flex min-h-svh flex-col">
      <section className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(110,170,10,0.45),transparent_70%)] pt-32 pb-16 sm:pt-36">
        <div className="relative mx-auto w-full max-w-5xl px-4 text-center">
          {floaters.map(({ Icon, className, delay }, i) => (
            <span
              key={i}
              aria-hidden
              style={{ animationDelay: `${500 + i * 120}ms` }}
              className={`absolute hidden motion-safe:animate-pop xl:block ${className}`}
            >
              <span
                className="grid size-full place-items-center rounded-full bg-brand/10 text-brand ring-1 ring-brand/15 motion-safe:animate-float"
                style={{ animationDelay: delay }}
              >
                <Icon className="size-1/2" />
              </span>
            </span>
          ))}
          <span
            aria-hidden
            style={{ animationDelay: '700ms' }}
            className="absolute top-[58%] -right-16 hidden motion-safe:animate-pop xl:block"
          >
            <MousePointer2 className="size-14 -rotate-20 fill-brand text-brand drop-shadow-brand motion-safe:animate-float" />
          </span>

          <h1 className="motion-safe:animate-rise type-display text-balance">
            Transparent Software Partner{' '}
            <span className="block">
              for{' '}
              <em className="bg-linear-to-r from-white to-brand bg-clip-text pr-1 text-transparent">
                Growing Teams
              </em>
            </span>
          </h1>
          <p
            style={{ animationDelay: '120ms' }}
            className="mx-auto mt-5 motion-safe:animate-rise max-w-3xl type-lead"
          >
            ShafaCode helps growing businesses build websites, apps, SaaS platforms, custom
            software, and IoT solutions with clear communication, transparent milestones, and
            scalable engineering.
          </p>
          <div
            style={{ animationDelay: '240ms' }}
            className="mt-10 flex motion-safe:animate-rise flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button asChild variant="brand" size="xl" className="w-full sm:w-auto">
              <Link href="/contact">Get Free Consultation</Link>
            </Button>
            <Button asChild variant="outline-dark" size="xl" className="group w-full sm:w-auto">
              <Link href="/portfolio">
                View Our Work
                <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Clients" className="border-y border-white/5 px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-10">
          <p className="text-xs font-medium tracking-widest text-body uppercase">
            Trusted by teams at
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {trustedBrands.map((brand) => (
              <li
                key={brand}
                className="font-heading text-xl font-semibold tracking-tight text-white/60 sm:text-2xl"
              >
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
