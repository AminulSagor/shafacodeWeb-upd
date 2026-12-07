'use client';

import { useEffect, useRef } from 'react';
import { wordmarkGlyphs } from './logo';

const MAX_LIFT = 12; // px on screen
const VIEW_W = 126.31;

/**
 * The logo wordmark (Neue Machina UltraBold, from the logo's own outlines)
 * drawn as an outline across the foot of the page. Letters lift toward the
 * cursor. Decorative: aria-hidden, still on touch and under reduced motion.
 */
export function FooterWordmark() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const area = svg?.parentElement;
    if (!svg || !area) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const letters = Array.from(svg.querySelectorAll<SVGGElement>('[data-letter]'));
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = svg.getBoundingClientRect().width;
        if (!width) return;
        // CSS transforms on SVG are in viewBox units: convert screen px.
        const unit = VIEW_W / width;
        // Read every letter first, then move them: one layout, not nine.
        const centers = letters.map((g) => {
          const r = g.getBoundingClientRect();
          return [r.left + r.width / 2, r.top + r.height / 2] as const;
        });
        letters.forEach((g, i) => {
          const dist = Math.hypot(e.clientX - centers[i][0], e.clientY - centers[i][1]);
          const lift = Math.max(0, 1 - dist / 360) * MAX_LIFT;
          g.style.transform = `translateY(${(-lift * unit).toFixed(3)}px)`;
        });
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      for (const g of letters) g.style.transform = '';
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
    <div aria-hidden className="mx-auto max-w-7xl select-none overflow-hidden px-6 pt-6 pb-8">
      <svg
        ref={ref}
        viewBox={`0 -3 ${VIEW_W} 21.27`}
        className="block h-auto w-full overflow-visible"
        focusable="false"
      >
        {wordmarkGlyphs.map((g) => (
          <g
            key={g.t}
            data-letter
            className="transition-transform duration-500 ease-out"
          >
            <g transform={g.t}>
              <path
                d={g.d}
                fill="none"
                stroke="var(--color-brand-line)"
                strokeOpacity="0.55"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
