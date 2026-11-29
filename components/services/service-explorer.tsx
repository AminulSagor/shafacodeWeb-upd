'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { serviceHref, services, type ServiceSlug } from '@/data/services';
import { cn } from '@/lib/utils';
import { hanken } from './fonts';
import { ServicePanel } from './service-panel';

// Figma accordion item fills (1:2452 open, 1:2458 closed).
const openFill: CSSProperties = {
  backgroundImage:
    'linear-gradient(180deg, rgb(146 185 54) 0%, rgb(106 134 40) 34%, rgb(85 108 33) 58%, rgb(65 82 26) 82%, rgb(48 60 20) 100%)',
};
const closedFill: CSSProperties = {
  backgroundImage:
    'linear-gradient(195.88deg, rgb(18 20 20) 8.6%, rgb(26 32 19 / 0.946) 58.56%, rgb(73 100 13 / 0.648) 148.16%, rgb(174 248 0 / 0) 188.85%)',
};

// On small screens the panel is placed right after the open item with CSS
// `order` (one DOM, no duplicate content). Literal class lists keep Tailwind
// able to see every value.
const ITEM_ORDER = ['order-0', 'order-2', 'order-4', 'order-6', 'order-8', 'order-10', 'order-12'];
const PANEL_ORDER = ['order-1', 'order-3', 'order-5', 'order-7', 'order-9', 'order-11', 'order-13'];

const PANEL_ID = 'service-panel';

// True after the first explorer mount, so a later mount means the visitor
// switched service with a client-side navigation.
let mountedBefore = false;

/** Scrolls the open item into view on one-column layouts when it moved away. */
function keepInView(el: HTMLElement | null) {
  if (!el || window.matchMedia('(min-width: 1024px)').matches) return;
  const { top } = el.getBoundingClientRect();
  if (top >= 80 && top <= window.innerHeight * 0.5) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
}

type Props = {
  initialSlug: ServiceSlug;
  /**
   * `state`: the Services overview, items switch the panel in place.
   * `link`: service detail pages, items link to the other detail pages.
   */
  mode: 'state' | 'link';
};

/** Services accordion and detail panel (Figma "Section - Footer" 1:2377). */
export function ServiceExplorer({ initialSlug, mode }: Props) {
  const [activeSlug, setActiveSlug] = useState<ServiceSlug>(initialSlug);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const switched = useRef(false);

  const activeIndex = Math.max(
    0,
    services.findIndex((s) => s.slug === activeSlug)
  );
  const active = services[activeIndex];
  const headingId = `${active.slug}-heading`;

  // Link mode: a client navigation remounts the page, keep the item visible.
  useEffect(() => {
    if (mode === 'link' && mountedBefore) keepInView(itemRefs.current[initialSlug]);
    mountedBefore = true;
  }, [mode, initialSlug]);

  // State mode: the panel moved, keep the newly opened item visible.
  useEffect(() => {
    if (!switched.current) return;
    keepInView(itemRefs.current[activeSlug]);
  }, [activeSlug]);

  return (
    <div className="mx-auto grid max-w-280 grid-cols-1 gap-4 lg:grid-cols-2 lg:grid-rows-[repeat(7,auto)_1fr] lg:gap-x-20">
      {services.map((service, i) => {
        const isOpen = service.slug === active.slug;
        const className = cn(
          'group flex w-full scroll-mt-28 items-center justify-between gap-4 rounded-xl border px-4.25 py-4.75 text-left backdrop-blur-sm transition-[transform,border-color,box-shadow,filter] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
          isOpen
            ? 'border-transparent border-b-brand/80 shadow-lg shadow-brand/10'
            : 'border-white/10 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5 motion-safe:hover:-translate-y-0.5'
        );
        const content = (
          <>
            <span
              className={cn(
                hanken.className,
                'text-lg font-medium uppercase leading-7 text-white sm:text-2xl sm:leading-9 lg:text-xl xl:text-2xl'
              )}
            >
              {service.title}
            </span>
            <span aria-hidden className="relative grid size-3.5 shrink-0 place-items-center">
              <Image
                src="/services/plus.svg"
                alt=""
                width={14}
                height={14}
                className={cn(
                  'absolute transition-[transform,opacity] duration-300',
                  isOpen ? 'rotate-90 opacity-0' : 'opacity-100 motion-safe:group-hover:rotate-90'
                )}
              />
              <Image
                src="/services/minus.svg"
                alt=""
                width={14}
                height={2}
                className={cn(
                  'absolute transition-opacity duration-300',
                  isOpen ? 'opacity-100' : 'opacity-0'
                )}
              />
            </span>
          </>
        );

        return (
          <div
            key={service.slug}
            data-reveal
            style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}
            className={cn(ITEM_ORDER[i], 'lg:order-none lg:col-start-1')}
          >
            {mode === 'link' ? (
              <Link
                ref={(el) => {
                  itemRefs.current[service.slug] = el;
                }}
                href={serviceHref(service.slug)}
                scroll={false}
                aria-current={isOpen ? 'page' : undefined}
                className={className}
                style={isOpen ? openFill : closedFill}
              >
                {content}
              </Link>
            ) : (
              <button
                ref={(el) => {
                  itemRefs.current[service.slug] = el;
                }}
                type="button"
                aria-expanded={isOpen}
                aria-controls={PANEL_ID}
                onClick={() => {
                  switched.current = true;
                  setActiveSlug(service.slug);
                }}
                className={className}
                style={isOpen ? openFill : closedFill}
              >
                {content}
              </button>
            )}
          </div>
        );
      })}

      <section
        id={PANEL_ID}
        aria-labelledby={headingId}
        className={cn(
          PANEL_ORDER[activeIndex],
          'px-1 pb-8 pt-4 lg:order-none lg:col-start-2 lg:row-span-8 lg:row-start-1 lg:p-0'
        )}
      >
        {/* Keyed so a switch remounts the content and replays the reveal. */}
        <ServicePanel
          key={active.slug}
          service={active}
          headingLevel={mode === 'link' ? 'h1' : 'h2'}
          headingId={headingId}
        />
      </section>
    </div>
  );
}
