import Link from 'next/link';
import { Fingerprint, MousePointer2, PlayCircle, Tag, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { trustedBrands } from '@/data/home';

const floaters = [
  { Icon: Zap, className: 'left-[9%] top-[38%] size-16', delay: '0s' },
  { Icon: Fingerprint, className: 'left-[18%] top-[44%] size-12', delay: '-2s' },
  { Icon: Tag, className: 'left-[14%] top-[66%] size-14', delay: '-4s' },
];

const HeroSection = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(110,170,10,0.45),transparent_70%)] pb-24 pt-44 sm:pt-52">
        {floaters.map(({ Icon, className, delay }, i) => (
          <span
            key={i}
            aria-hidden
            style={{ animationDelay: `${500 + i * 120}ms` }}
            className={`absolute hidden motion-safe:animate-pop lg:block ${className}`}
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
          className="absolute top-[48%] right-[10%] hidden motion-safe:animate-pop lg:block"
        >
          <MousePointer2 className="size-14 -rotate-20 fill-brand text-brand drop-shadow-brand motion-safe:animate-float" />
        </span>

        <div className="relative mx-auto max-w-5xl px-4 text-center">
          <h1 className="motion-safe:animate-rise font-display text-4xl/tight font-light tracking-tight min-[400px]:text-5xl/tight sm:text-6xl/tight lg:text-7xl/20">
            Transparent Software Partner for{' '}
            <em className="block bg-linear-to-r from-white to-brand bg-clip-text pb-2 text-transparent">
              Growing Teams
            </em>
          </h1>
          <p
            style={{ animationDelay: '120ms' }}
            className="mx-auto mt-4 motion-safe:animate-rise max-w-3xl text-base/relaxed text-body sm:text-lg/7"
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
            <Button asChild variant="outline-dark" size="xl" className="w-full px-8 sm:w-auto">
              <Link href="/portfolio">
                <PlayCircle className="size-5" />
                Watch Demo
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Trusted by" className="border-y border-white/5 py-10">
        <p className="text-center text-xs font-medium tracking-widest text-body uppercase">
          Trusted by teams around the world
        </p>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max gap-16 pr-16">
            {[...trustedBrands, ...trustedBrands, ...trustedBrands, ...trustedBrands].map(
              (brand, i) => (
                <span
                  key={i}
                  aria-hidden={i >= trustedBrands.length}
                  className="text-4xl font-bold tracking-tight text-white/15"
                >
                  {brand}
                </span>
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
