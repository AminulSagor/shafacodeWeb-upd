import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const trust = ['Reply within 12 hours', 'Fixed milestones and pricing', 'You own the source code'];

/** Closing call to action on the packages page, over a soft lime glow. */
const CtaBand = () => (
  <section aria-labelledby="cta-title" className="relative isolate overflow-hidden px-4 py-20 lg:py-28">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,rgba(110,150,10,0.4),transparent_70%)]"
    />
    <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
      <h2 id="cta-title" data-reveal className="max-w-3xl type-h2 text-white">
        Have an Idea? Let&apos;s Build It <em className="text-brand">Clearly and Reliably</em>.
      </h2>
      <p
        data-reveal
        style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
        className="mt-6 max-w-xl text-body"
      >
        Tell us what you want to build. We will help you understand the scope, timeline, budget,
        and best technical direction.
      </p>
      <div
        data-reveal
        style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
        className="mt-9 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center"
      >
        <Button asChild variant="brand" size="xl" className="group px-7">
          <Link href="/contact?type=consultation">
            Book a Free Consultation
            <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
          </Link>
        </Button>
        <Button asChild variant="outline-dark" size="xl" className="px-7">
          <Link href="/contact?type=estimate">Request Project Estimate</Link>
        </Button>
      </div>
      <ul className="mt-8 flex flex-col items-center gap-x-8 gap-y-3 md:flex-row">
        {trust.map((t, i) => (
          <li
            key={t}
            data-reveal
            style={{ '--reveal-delay': `${260 + i * 90}ms` } as React.CSSProperties}
            className="flex items-center gap-2 text-sm text-body"
          >
            <span className="grid size-5 place-items-center rounded-full bg-brand/15 text-brand" aria-hidden>
              <Check className="size-3" strokeWidth={3} />
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default CtaBand;
