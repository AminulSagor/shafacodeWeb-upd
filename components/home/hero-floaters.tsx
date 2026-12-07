'use client';

import { useEffect, useRef } from 'react';
import { Fingerprint, MousePointer2, Tag, Zap } from 'lucide-react';

const RADIUS = 180; // px: how near the cursor must come to pull an icon
const PULL = 0.45; // share of the distance an icon moves toward a near cursor
const GROW = 0.14; // extra scale when the cursor is on the icon
// Spring: pull toward the target and velocity kept per 60 Hz step. It
// settles in about half a second with a slight overshoot.
const STIFF = 0.06;
const DAMP = 0.7;

// Positions are relative to the hero's text column, so the icons sit in the
// gutters beside it and never cover the headline. `depth` is how far (px)
// an icon drifts when the cursor is at the hero's edge: different depths
// read as layers.
const circles = [
  { Icon: Zap, className: '-left-24 top-[6%] size-16', delay: '0s', depth: 14 },
  { Icon: Fingerprint, className: '-left-16 top-[50%] size-12', delay: '-2s', depth: 8 },
  { Icon: Tag, className: '-left-20 top-[82%] size-14', delay: '-4s', depth: 11 },
];
const CURSOR_DEPTH = 18;

/**
 * The hero's floating icons. With a mouse, all of them drift a little with
 * the cursor anywhere in the hero; one the cursor comes near leans toward
 * it and grows, and under the cursor it lights up and tilts. They spring
 * back when the cursor leaves. Decorative: aria-hidden, still on touch and
 * under reduced motion (the hover colours stay).
 */
export function HeroFloaters() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const area = root?.closest('section');
    if (!root || !area) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Measure the still outer span, move the inner one: the motion never
    // shifts the point it is measured from.
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-magnet]'));
    const anchors = items.map((el) => el.parentElement!);
    const depths = items.map((el) => Number(el.dataset.depth) || 10);
    const state = items.map(() => ({ x: 0, y: 0, s: 1, vx: 0, vy: 0, vs: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;

    const step = (now: number) => {
      // Whole 60 Hz steps since the last frame, so the feel is the same at
      // any refresh rate.
      const steps = last ? Math.min(4, Math.max(1, Math.round((now - last) / (1000 / 60)))) : 1;
      last = now;
      const box = area.getBoundingClientRect();
      // Read every rect first, then write: one layout per frame.
      const centers = anchors.map((a) => {
        const r = a.getBoundingClientRect();
        return r.width ? ([r.left + r.width / 2, r.top + r.height / 2] as const) : null;
      });
      let moving = false;
      items.forEach((el, i) => {
        const c = centers[i];
        let tx = 0;
        let ty = 0;
        let ts = 1;
        if (pointer && c) {
          // Anywhere in the hero: a small drift with the cursor.
          tx = ((pointer.x - box.left) / box.width - 0.5) * 2 * depths[i];
          ty = ((pointer.y - box.top) / box.height - 0.5) * 2 * depths[i];
          // Near the icon: a stronger pull toward the cursor, and it grows.
          const dx = pointer.x - c[0];
          const dy = pointer.y - c[1];
          const near = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS);
          tx += dx * PULL * near;
          ty += dy * PULL * near;
          ts += GROW * near;
        }
        const s = state[i];
        for (let k = 0; k < steps; k++) {
          s.vx = (s.vx + (tx - s.x) * STIFF) * DAMP;
          s.vy = (s.vy + (ty - s.y) * STIFF) * DAMP;
          s.vs = (s.vs + (ts - s.s) * STIFF) * DAMP;
          s.x += s.vx;
          s.y += s.vy;
          s.s += s.vs;
        }
        const settled =
          Math.abs(tx - s.x) + Math.abs(ty - s.y) + Math.abs(s.vx) + Math.abs(s.vy) < 0.05 &&
          Math.abs(ts - s.s) + Math.abs(s.vs) < 0.0005;
        if (settled) Object.assign(s, { x: tx, y: ty, s: ts, vx: 0, vy: 0, vs: 0 });
        else moving = true;
        el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        el.style.scale = s.s.toFixed(4);
      });
      frame = moving ? requestAnimationFrame(step) : 0;
      if (!moving) last = 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer = { x: e.clientX, y: e.clientY };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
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
      {circles.map(({ Icon, className, delay, depth }, i) => (
        <span
          key={i}
          aria-hidden
          style={{ animationDelay: `${500 + i * 120}ms` }}
          className={`absolute hidden motion-safe:animate-pop xl:block ${className}`}
        >
          <span data-magnet data-depth={depth} className="group/f block size-full">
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
        <span data-magnet data-depth={CURSOR_DEPTH} className="group/f block size-full">
          <MousePointer2 className="size-14 -rotate-20 fill-brand text-brand drop-shadow-brand transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:animate-float motion-safe:group-hover/f:-rotate-6 motion-safe:group-hover/f:scale-110" />
        </span>
      </span>
    </div>
  );
}
