import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

/** "Not Sure Which Service You Need?" (Figma 1:2538). */
export function ServicesCta() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-8 lg:py-30">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(174,248,0,0.075),transparent_60%)] motion-safe:animate-glow-pulse"
      />
      <div
        data-reveal="scale"
        className="relative mx-auto flex max-w-224 flex-col items-center rounded-2xl border border-white/5 bg-surface/60 px-6 py-16 text-center backdrop-blur-sm sm:px-12 sm:py-30"
      >
        <h2
          className="max-w-160 type-h2 text-white"
        >
          Not Sure Which Service You Need?
        </h2>
        <p
          data-reveal
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
          className="mt-8 max-w-160 text-base leading-7 text-body sm:text-lg"
        >
          Tell us about your idea, goal, or business problem. We will help you choose the
          right solution, timeline, and budget.
        </p>
        <div
          data-reveal
          style={{ '--reveal-delay': '220ms' } as CSSProperties}
          className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:mt-12 sm:w-auto sm:flex-row"
        >
          <Button asChild variant="brand" size="xl" className="w-full sm:w-auto">
            <Link href="/contact">Book a Free Consultation</Link>
          </Button>
          <Button asChild variant="outline-dark" size="xl" className="w-full sm:w-auto">
            <Link href="/portfolio">View Our Work</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
