import Image from 'next/image';

import { principles, type Principle } from '@/data/about';
import { cn } from '@/lib/utils';

import { revealDelay } from './reveal';

// Lime corner glow per card (Figma radial fills on each card).
const glow: Record<Principle['glow'], string> = {
  'bottom-right': 'bg-radial-[ellipse_100%_100%_at_94%_94%]',
  'bottom-left': 'bg-radial-[ellipse_100%_100%_at_6%_94%]',
  'top-right': 'bg-radial-[ellipse_100%_100%_at_96%_12%]',
  'top-left': 'bg-radial-[ellipse_100%_100%_at_2%_0%]',
};

/** Figma: About Us Page > Philosophy Section (1:1330). */
const Philosophy = () => (
  <section className="px-4 py-16 sm:px-6 sm:py-15">
    <div className="mx-auto max-w-245">
      <h2
        data-reveal
        className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-24"
      >
        Our Philosophy
      </h2>
      <p
        data-reveal
        style={revealDelay(100)}
        className="mt-4 max-w-175 text-lg font-light leading-7 text-body sm:mt-0 sm:text-xl"
      >
        We believe successful software is built through transparency, trust,
        and shared growth. Our work is guided by a Win Win Paradigm.
      </p>

      <ul className="mt-11 grid gap-6 sm:grid-cols-2 sm:gap-8">
        {principles.map((p, i) => (
          <li key={p.title} data-reveal style={revealDelay(i * 90)}>
            <article
              className={cn(
                'group relative h-full min-h-60 overflow-hidden rounded-xl border border-brand/20 from-brand/30 from-5% via-brand-ring/15 via-45% to-transparent to-90% p-4.25 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-500 ease-out-expo sm:min-h-71',
                'hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/10 motion-safe:hover:-translate-y-1',
                glow[p.glow]
              )}
            >
              <span
                className="flex size-12 animate-float items-center justify-center rounded-full bg-surface ring-1 ring-brand/0 transition-[box-shadow] duration-500 group-hover:ring-brand/40"
                style={{ animationDelay: `${i * -1.4}s` }}
              >
                <Image
                  src={p.icon.src}
                  alt=""
                  width={p.icon.width}
                  height={p.icon.height}
                  unoptimized
                />
              </span>
              <h3 className="font-heading mt-1 max-w-80 pt-3 text-3xl font-normal leading-tight">
                {p.title}
              </h3>
              <p className="mt-1 max-w-75 text-base leading-6 text-body">
                {p.description}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Philosophy;
