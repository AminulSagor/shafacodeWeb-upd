import type { CSSProperties } from 'react';
import { PillLink } from './pill-link';

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

/** Services page hero (Figma 1:2363). */
export function ServicesHero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-40 text-center sm:pt-45">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-155 bg-[radial-gradient(ellipse_78%_78%_at_50%_0%,rgba(175,244,12,0.36),rgba(164,199,83,0.18)_50%,transparent)]"
      />
      <div className="relative mx-auto max-w-256">
        <h1
          data-reveal
          className="text-4xl font-medium leading-tight tracking-tighter text-zinc-200 sm:text-5xl sm:leading-12.5"
        >
          Services built for
          <br />
          <span className="bg-linear-to-r from-brand to-brand-line bg-clip-text pr-1 italic text-transparent">
            Modern Digital
          </span>{' '}
          Growth.
        </h1>
        <p
          data-reveal
          style={delay(120)}
          className="mx-auto mt-6 max-w-140 font-heading text-lg font-light leading-7 text-body/80 sm:text-xl"
        >
          From UI/UX design to full-scale software development, ShafaCode helps businesses
          build websites, apps, SaaS platforms, custom systems, and IoT solutions with
          clarity, speed, and scalable execution.
        </p>
        <div
          data-reveal
          style={delay(240)}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:mt-16 sm:flex-row"
        >
          <PillLink href="/contact" className="w-full sm:w-auto">
            Book a Free Consultation
          </PillLink>
          <PillLink href="/portfolio" variant="outline" className="w-full sm:w-auto">
            View Our Work
          </PillLink>
        </div>
      </div>
    </section>
  );
}
