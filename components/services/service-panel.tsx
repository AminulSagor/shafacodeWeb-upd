import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Service } from '@/data/services';
import { cn } from '@/lib/utils';
import { hanken } from './fonts';

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const label = 'font-sans text-sm font-medium uppercase leading-3.5 tracking-wider text-zinc-200';

type Props = {
  service: Service;
  /** h1 on a service detail page, h2 inside the Services overview. */
  headingLevel: 'h1' | 'h2';
  headingId: string;
};

/** Right column of the services explorer (Figma 1:2379). */
export function ServicePanel({ service, headingLevel: Heading, headingId }: Props) {
  const { detail } = service;

  return (
    <div className="flex flex-col gap-8">
      <div data-reveal="fade" className="flex flex-wrap items-center gap-2">
        <span aria-hidden className={cn(hanken.className, 'text-3xl font-bold leading-8 text-white/15')}>
          {service.number}
        </span>
        <span className="rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-xs font-medium uppercase leading-3.5 tracking-widest text-brand sm:text-sm">
          {service.title}
        </span>
      </div>

      <Heading
        id={headingId}
        data-reveal
        style={delay(60)}
        className={cn(hanken.className, 'text-4xl font-medium leading-tight text-white sm:text-5xl')}
      >
        {detail.heading}
      </Heading>

      <p data-reveal style={delay(120)} className="max-w-130 text-base leading-6 text-body">
        {detail.description}
      </p>

      <div
        data-reveal
        style={delay(180)}
        className="mt-4 rounded-xl border border-white/5 bg-surface/60 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand/20 sm:p-8"
      >
        <h3 className={label}>What we build</h3>
        <ul className="mt-4 space-y-2">
          {detail.whatWeBuild.map((item) => (
            <li key={item} className="flex items-center gap-3 text-base leading-6 text-body">
              <Image src="/services/check.svg" alt="" width={15} height={15} className="shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div data-reveal style={delay(240)}>
        <h3 className={label}>Best for</h3>
        <ul className="mt-2 flex flex-wrap gap-2">
          {detail.bestFor.map((item) => (
            <li
              key={item}
              className="rounded-full bg-white/9 px-3 py-1 text-sm font-medium leading-3.5 tracking-wider text-body"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div data-reveal style={delay(300)} className="mt-4 border-t border-white/10 pt-4.25">
        <h3 className={label}>Tech stack</h3>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-4 text-sm font-medium leading-3.5 tracking-wider text-body/70">
          {detail.techStack.map((item, i) => (
            <li key={item}>
              {item}
              {i < detail.techStack.length - 1 && (
                <span aria-hidden className="ml-4">
                  •
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div data-reveal style={delay(360)} className="mt-4">
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-sm text-sm font-medium leading-3.5 tracking-wider text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70 focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
        >
          {detail.cta}
          <Image
            src="/services/arrow-right.svg"
            alt=""
            width={12}
            height={12}
            className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );
}
