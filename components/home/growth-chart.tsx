'use client';

import { useId, useRef, useState, type PointerEvent } from 'react';

const W = 280;
const H = 140;
const END_X = 235;
const LINE = 'M0 125 C30 105 55 105 80 118 C105 128 115 70 150 62 C185 55 210 40 235 18';

type Point = { x: number; y: number };

/** The point on the curve at viewBox x (the curve only moves rightwards). */
function pointAtX(path: SVGPathElement, x: number): Point {
  let lo = 0;
  let hi = path.getTotalLength();
  for (let n = 0; n < 24; n++) {
    const mid = (lo + hi) / 2;
    if (path.getPointAtLength(mid).x < x) lo = mid;
    else hi = mid;
  }
  const p = path.getPointAtLength(hi);
  return { x: p.x, y: p.y };
}

/**
 * Scalable Delivery chart: draws in on scroll, and the pointer reads the
 * curve (a guide line and dot follow it with the month and user count).
 */
export function GrowthChart() {
  const measure = useRef<SVGPathElement>(null);
  const [at, setAt] = useState<Point | null>(null);
  const gradient = useId();

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (!measure.current || !r.width) return;
    const x = Math.min(END_X, Math.max(0, ((e.clientX - r.left) / r.width) * W));
    setAt(pointAtX(measure.current, x));
  };

  const month = at ? Math.round((at.x / END_X) * 11) + 1 : 12;
  const users = at ? Math.max(1, Math.round(((H - at.y) / (H - 18)) * 50)) : 50;
  const flip = at !== null && at.x > W / 2;

  return (
    <div
      onPointerMove={onMove}
      onPointerDown={onMove}
      onPointerLeave={() => setAt(null)}
      onPointerCancel={() => setAt(null)}
      className="relative min-h-36 flex-1 touch-pan-y overflow-hidden rounded-lg border border-white/10 bg-white/2 transition-colors duration-300 group-hover:border-brand/20"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a9a0a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#6a9a0a" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          data-reveal="fade"
          style={{ '--reveal-delay': '500ms' } as React.CSSProperties}
          d={`${LINE} L${END_X} ${H} L0 ${H} Z`}
          fill={`url(#${gradient})`}
        />
        <path
          data-reveal="draw"
          pathLength={1}
          d={LINE}
          fill="none"
          stroke="#d9e8b0"
          strokeWidth="2"
        />
        {/* Measured only: getPointAtLength ignores the pathLength above in some browsers. */}
        <path ref={measure} d={LINE} fill="none" stroke="none" />
      </svg>

      {/* HTML markers stay round however the chart stretches. */}
      <span
        aria-hidden
        className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white motion-safe:animate-glow-pulse"
        style={{ left: `${(END_X / W) * 100}%`, top: `${(18 / H) * 100}%`, opacity: at ? 0.35 : 1 }}
      />
      {at && (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 border-l border-dashed border-brand/50"
            style={{ left: `${(at.x / W) * 100}%` }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-surface shadow-brand-soft"
            style={{ left: `${(at.x / W) * 100}%`, top: `${(at.y / H) * 100}%` }}
          />
        </>
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute top-2 rounded-md border border-white/10 bg-black/70 px-2 py-1 text-[11px] leading-tight text-white backdrop-blur-sm transition-opacity duration-200"
        style={
          at
            ? flip
              ? { right: `${100 - (at.x / W) * 100}%`, marginRight: 10 }
              : { left: `${(at.x / W) * 100}%`, marginLeft: 10 }
            : { left: 8, opacity: 0 }
        }
      >
        <span className="block text-body">Month {month}</span>
        <span className="block font-medium text-brand">{users}k users</span>
      </span>
    </div>
  );
}
