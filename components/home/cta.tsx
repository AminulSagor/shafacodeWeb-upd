import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Gauge, Ruler, ShieldCheck } from 'lucide-react';

const trust = [
  { icon: ShieldCheck, label: 'Your Trusted Agency' },
  { icon: Gauge, label: 'Fast Execution' },
  { icon: Ruler, label: 'Solid Architecture' },
];

const CtaSection = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[radial-gradient(ellipse_70%_60%_at_100%_100%,rgba(110,150,10,0.45),transparent_70%)] px-4 py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <span
          data-reveal="scale"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 text-xs uppercase tracking-widest text-slate-200"
        >
          <span className="h-2 w-2 rounded-full bg-brand" />
          Start Your Journey
        </span>
        <h2 data-reveal className="mt-8 text-5xl font-semibold leading-tight sm:text-6xl">
          Have an Idea? Let&apos;s Build It
          <span className="block text-brand">
            Clearly <span className="text-white">and</span> Reliably.
          </span>
        </h2>
        <p
          data-reveal
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          className="mx-auto mt-8 max-w-xl text-body"
        >
          Tell us what you want to build. We will help you understand the scope, timeline, budget,
          and best technical direction.
        </p>
        <div
          data-reveal
          style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button asChild variant="brand" size="xl" className="group w-full px-7 sm:w-auto">
            <Link href="/contact">
              Book a Free Consultation
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild variant="outline-dark" size="xl" className="w-full px-7 sm:w-auto">
            <Link href="/contact?type=estimate">Request Project Estimate</Link>
          </Button>
        </div>

        <ul className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-sm text-slate-400">
          {trust.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              data-reveal
              style={{ '--reveal-delay': `${260 + i * 90}ms` } as React.CSSProperties}
              className="flex flex-col items-center gap-2"
            >
              <Icon
                className="size-6 text-brand/80 motion-safe:animate-float"
                style={{ animationDelay: `${-i * 1.5}s` }}
              />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CtaSection;
