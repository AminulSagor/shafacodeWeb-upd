'use client';

import { useEffect, useRef } from 'react';
import { Fingerprint, MousePointer2, Tag, Zap } from 'lucide-react';

const RADIUS = 180; // px: how near the cursor must come to pull an icon
const PULL = 0.45; // share of the distance an icon moves toward the cursor
const GROW = 0.14; // extra scale when the cursor is on the icon

// Positions are relative to the hero's text column, so the icons sit in the
// gutters beside it and never cover the headline.
const circles = [
  { Icon: Zap, className: '-left-24 top-[6%] size-16', delay: '0s' },
  { Icon: Fingerprint, className: '-left-16 top-[50%] size-12', delay: '-2s' },
  { Icon: Tag, className: '-left-20 top-[82%] size-14', delay: '-4s' },
];

// The pull eases with a slight overshoot, so an icon springs back on leave.
const magnet =
  'group/f block size-full transition-[translate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]';

/**
 * The hero's floating icons. With a mouse, each one leans toward the cursor
 * as it comes near and grows a little, then springs back; under the cursor
 * it lights up and tilts. Decorative: aria-hidden, still on touch and under
 * reduced motion (the hover colours stay).
 */
export function HeroFloaters() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const area = root?.closest('section');
    if (!root || !area) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Measure the still outer span, move the inner one: the pull never
    // shifts the point it is measured from.
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-magnet]'));
    const anchors = items.map((el) => el.parentElement!);
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const centers = anchors.map((a) => {
          const r = a.getBoundingClientRect();
          return r.width ? ([r.left + r.width / 2, r.top + r.height / 2] as const) : null;
        });
        items.forEach((el, i) => {
          const c = centers[i];
          const dx = c ? e.clientX - c[0] : 0;
          const dy = c ? e.clientY - c[1] : 0;
          const near = c ? Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS) : 0;
          el.style.translate = near
            ? `${(dx * PULL * near).toFixed(1)}px ${(dy * PULL * near).toFixed(1)}px`
            : '';
          el.style.scale = near ? (1 + GROW * near).toFixed(3) : '';
        });
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      for (const el of items) {
        el.style.translate = '';
        el.style.scale = '';
      }
    };

    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="contents">
      {circles.map(({ Icon, className, delay }, i) => (
        <span
          key={i}
          aria-hidden
          style={{ animationDelay: `${500 + i * 120}ms` }}
          className={`absolute hidden motion-safe:animate-pop xl:block ${className}`}
        >
          <span data-magnet className={magnet}>
            <span
              className="grid size-full place-items-center rounded-full bg-brand/10 text-brand ring-1 ring-brand/15 transition-[background-color,box-shadow] duration-300 group-hover/f:bg-brand/20 group-hover/f:shadow-brand-soft group-hover/f:ring-brand/50 motion-safe:animate-float"
              style={{ animationDelay: delay }}
            >
              <Icon className="size-1/2 transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:group-hover/f:-rotate-12 motion-safe:group-hover/f:scale-115" />
            </span>
          </span>
        </span>
      ))}
      <span
        aria-hidden
        style={{ animationDelay: '700ms' }}
        className="absolute top-[58%] -right-16 hidden motion-safe:animate-pop xl:block"
      >
        <span data-magnet className={magnet}>
          <MousePointer2 className="size-14 -rotate-20 fill-brand text-brand drop-shadow-brand transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:animate-float motion-safe:group-hover/f:-rotate-6 motion-safe:group-hover/f:scale-110" />
        </span>
      </span>
    </div>
  );
}
