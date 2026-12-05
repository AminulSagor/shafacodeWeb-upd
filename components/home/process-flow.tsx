'use client';

import * as React from 'react';
import Image from 'next/image';

import {
  CARD_BOXES,
  HUB,
  LEGS,
  REST_CARD_H,
  VIEW,
  at,
  legPoints,
  taper,
  tipCorrection,
  type Pt,
} from './process-geometry';

export type ProcessStep = {
  n: string;
  title: string;
  text: string;
  icon: string;
  iconW: number;
  iconH: number;
  /** Card gradient angle from Figma (dark corner away from the hub). */
  angle: number;
};

const PHASES = [0, 1.7, 3.1, 4.4, 2.3, 5.2];
const AMP = 7;
/** How far a card or the hub can be pulled (canvas units). */
const LIMIT = 110;
const REACH = 220;

type Body = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  drag: Pt | null;
  grab: Pt;
};

const body = (): Body => ({
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  drag: null,
  grab: { x: 0, y: 0 },
});
/** Rubber band: free near home, firmer the further it goes. */
const elastic = (d: number) => Math.sign(d) * LIMIT * (1 - Math.exp(-Math.abs(d) / LIMIT));

/** Leg ends for cards of the expected height, used until cards are measured. */
const restTips = LEGS.map((_, i) => tipCorrection(i, REST_CARD_H));

const restLegs = LEGS.map((_, i) =>
  legPoints(i, {
    t: 0,
    phase: PHASES[i],
    amp: AMP,
    tip: restTips[i],
    root: { x: 0, y: 0 },
  }),
);

/**
 * Animated process diagram (Figma Old Design 1:520). Each Figma leg slithers
 * with a wave that runs from the hub to its card, a glowing signal travels
 * outward, legs reach for a nearby pointer, and a hovered card's leg grips
 * (thicker, brighter, calmer). Cards and the hub can be dragged and spring
 * back; the legs stretch with them. One animation frame loop writes the SVG
 * and card transforms directly, and it only runs while the diagram is on
 * screen and motion is allowed.
 */
export function ProcessFlow({ steps }: { steps: ProcessStep[] }) {
  const root = React.useRef<HTMLDivElement>(null);
  const lines = React.useRef<(SVGPathElement | null)[]>([]);
  const glows = React.useRef<(SVGPathElement | null)[]>([]);
  const dots = React.useRef<(SVGCircleElement | null)[]>([]);
  const cards = React.useRef<(HTMLLIElement | null)[]>([]);
  const hubEl = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState<number | null>(null);

  const live = React.useRef({
    active: null as number | null,
    pointer: null as Pt | null,
    scale: 1,
  });
  const bodies = React.useRef<Body[]>(steps.map(body));
  const hub = React.useRef<Body>(body());
  /** Per leg: how far its end moves so it lands on the card as measured. */
  const tips = React.useRef<Pt[]>(restTips);

  React.useEffect(() => {
    live.current.active = active;
  }, [active]);

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const n = steps.length;
    const grip = new Array<number>(n).fill(0);
    const pull = new Array<number>(n).fill(0);
    const energy = new Array<number>(n).fill(0);
    let t = 0;
    let prev = 0;
    let raf = 0;
    let visible = false;

    /** Draws the legs at rest (no motion, or before the first frame). */
    const paintRest = () => {
      for (let i = 0; i < n; i++) {
        const p = legPoints(i, {
          t: 0,
          phase: PHASES[i],
          amp: AMP,
          tip: tips.current[i],
          root: { x: 0, y: 0 },
        });
        lines.current[i]?.setAttribute('d', taper(p, 2.6, 1));
        glows.current[i]?.setAttribute('d', taper(p, 9, 2.5));
      }
    };
    const measure = () => {
      const scale = el.getBoundingClientRect().width / VIEW.w || 1;
      live.current.scale = scale;
      // Cards are shorter than in Figma; keep every leg ending on its card.
      tips.current = LEGS.map((_, i) => {
        const h = cards.current[i]?.offsetHeight;
        return tipCorrection(i, h ? h / scale : REST_CARD_H);
      });
      if (!raf) paintRest();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    cards.current.forEach((c) => c && ro.observe(c));

    const step = (b: Body, dt: number) => {
      if (b.drag) return;
      // Critically damped-ish spring back home.
      const k = 170;
      const c = 16;
      b.vx += (-k * b.x - c * b.vx) * dt;
      b.vy += (-k * b.y - c * b.vy) * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0;
      prev = now;
      t += dt;
      const L = live.current;
      const h = hub.current;
      step(h, dt);
      if (hubEl.current)
        hubEl.current.style.transform = `translate3d(${h.x * L.scale}px, ${h.y * L.scale}px, 0)`;

      for (let i = 0; i < n; i++) {
        const b = bodies.current[i];
        const px = b.x;
        const py = b.y;
        step(b, dt);
        const speed = dt ? Math.hypot(b.x - px, b.y - py) / dt : 0;
        energy[i] = Math.max(Math.min(1, speed / 600), energy[i] - dt * 0.8);

        // Each card bobs gently on its own rhythm; the leg follows.
        const bob = {
          x: Math.cos(t * 0.6 + PHASES[i]) * 2.2,
          y: Math.sin(t * 0.8 + PHASES[i]) * 4,
        };
        const tip = { x: b.x + bob.x, y: b.y + bob.y };
        const c = cards.current[i];
        if (c) c.style.transform = `translate3d(${tip.x * L.scale}px, ${tip.y * L.scale}px, 0)`;

        let target = 0;
        if (L.pointer && !b.drag && !h.drag) {
          const mid = at(LEGS[i], 0.5);
          target = Math.max(0, 1 - Math.hypot(L.pointer.x - mid.x, L.pointer.y - mid.y) / REACH);
        }
        pull[i] += (target - pull[i]) * Math.min(1, dt * 4);
        grip[i] += ((L.active === i ? 1 : 0) - grip[i]) * Math.min(1, dt * 7);
        const g = grip[i];

        const end = tips.current[i];
        const p = legPoints(i, {
          t,
          phase: PHASES[i],
          amp: AMP * (1 - 0.5 * g) * (1 + energy[i] * 2.5),
          tip: { x: tip.x + end.x, y: tip.y + end.y },
          root: { x: h.x, y: h.y },
          reach: L.pointer,
          pull: pull[i],
        });
        lines.current[i]?.setAttribute('d', taper(p, 2.6 + 1.6 * g, 1 + 0.6 * g));
        const glow = glows.current[i];
        if (glow) {
          glow.setAttribute('d', taper(p, 9 + 4 * g, 2.5 + g));
          glow.setAttribute('fill-opacity', (0.1 + 0.18 * g).toFixed(3));
        }
        // A signal pulse travels from the hub out to the card.
        const u = (t * (0.32 + 0.25 * g) + i / n) % 1;
        const d = dots.current[i];
        if (d) {
          const q = at(p, u);
          d.setAttribute('cx', q.x.toFixed(1));
          d.setAttribute('cy', q.y.toFixed(1));
          d.setAttribute('opacity', Math.sin(Math.PI * u).toFixed(2));
        }
      }
    };

    const start = () => {
      if (raf || !visible || document.hidden || reduce.matches) return;
      prev = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(el);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);
    const onMotion = () => (reduce.matches ? stop() : start());
    reduce.addEventListener('change', onMotion);

    const toCanvas = (e: PointerEvent): Pt => {
      const r = el.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * VIEW.w,
        y: ((e.clientY - r.top) / r.height) * VIEW.h,
      };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return; // no hover on touch, a tap would pin the reach
      live.current.pointer = toCanvas(e);
    };
    const onLeave = () => (live.current.pointer = null);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reduce.removeEventListener('change', onMotion);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [steps.length]);

  /** Drags a body (card or hub, picked by data-body) and lets it spring back. */
  const bodyOf = (el: HTMLElement): Body => {
    const k = el.dataset.body;
    return k === 'hub' ? hub.current : bodies.current[Number(k)];
  };
  const drag = {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const b = bodyOf(e.currentTarget);
      const s = live.current.scale;
      b.drag = { x: e.clientX / s, y: e.clientY / s };
      b.grab = { x: b.x, y: b.y };
      b.vx = 0;
      b.vy = 0;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const b = bodyOf(e.currentTarget);
      if (!b.drag) return;
      const s = live.current.scale;
      b.x = elastic(b.grab.x + e.clientX / s - b.drag.x);
      b.y = elastic(b.grab.y + e.clientY / s - b.drag.y);
    },
    onPointerUp: (e: React.PointerEvent<HTMLElement>) => {
      bodyOf(e.currentTarget).drag = null;
    },
    onPointerCancel: (e: React.PointerEvent<HTMLElement>) => {
      bodyOf(e.currentTarget).drag = null;
    },
  };

  return (
    <div
      ref={root}
      className="relative mx-auto aspect-16/9 w-full max-w-256 touch-pan-y select-none"
    >
      <svg
        aria-hidden
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        {restLegs.map((p, i) => (
          <g key={i}>
            <path
              ref={(el) => {
                glows.current[i] = el;
              }}
              d={taper(p, 9, 2.5)}
              className="fill-brand"
              fillOpacity={0.1}
            />
            <path
              ref={(el) => {
                lines.current[i] = el;
              }}
              d={taper(p, 2.6, 1)}
              className="fill-brand-line"
            />
            <circle
              ref={(el) => {
                dots.current[i] = el;
              }}
              cx={HUB.x}
              cy={HUB.y}
              r={3}
              opacity={0}
              className="fill-brand motion-reduce:hidden"
            />
          </g>
        ))}
      </svg>

      <div
        ref={hubEl}
        className="absolute top-1/2 left-1/2 z-10 -mt-24 -ml-24 grid size-48 cursor-grab place-items-center rounded-full border border-brand/30 bg-surface/80 backdrop-blur-sm active:cursor-grabbing"
        data-body="hub"
        {...drag}
      >
        <span
          aria-hidden
          className="absolute -inset-3 rounded-full border border-dashed border-brand/20 motion-safe:animate-spin-slow"
        />
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-brand/10 blur-xl motion-safe:animate-glow-pulse"
        />
        <div className="relative flex flex-col items-center gap-1">
          <Image
            src="/process/hub.svg"
            alt=""
            width={48}
            height={46}
            unoptimized
            className="motion-safe:animate-float"
          />
          <span className="pt-1 text-sm font-medium tracking-widest text-brand uppercase">
            Process Flow
          </span>
        </div>
      </div>

      <ol aria-label="Our process">
        {steps.map((s, i) => (
          <li
            key={s.n}
            ref={(el) => {
              cards.current[i] = el;
            }}
            className="absolute z-20 w-1/4 cursor-grab active:cursor-grabbing"
            style={{
              left: `${CARD_BOXES[i].left}%`,
              top: `${CARD_BOXES[i].top}%`,
            }}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive((a) => (a === i ? null : a))}
            data-body={i}
            {...drag}
          >
            <div
              data-reveal="scale"
              style={{ '--reveal-delay': `${150 + i * 90}ms` } as React.CSSProperties}
              className="group"
            >
              <ProcessCard step={s} active={active === i} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProcessCard({ step, active = false }: { step: ProcessStep; active?: boolean }) {
  return (
    <div
      data-active={active || undefined}
      className="flex flex-col gap-1 rounded-xl border border-white/10 p-4.25 backdrop-blur-md transition-[border-color,box-shadow] duration-300 data-active:border-brand/40 data-active:shadow-brand-soft"
      style={{
        backgroundImage: `linear-gradient(${step.angle}deg, rgb(18 20 20) 7%, rgb(26 32 19 / 0.946) 66%, rgb(73 100 13 / 0.648) 160%, rgb(174 248 0 / 0) 205%)`,
      }}
    >
      <p className="flex items-center justify-between">
        <span className="font-heading text-2xl/8 font-semibold text-brand">{step.n}</span>
        <Image
          src={step.icon}
          alt=""
          width={step.iconW}
          height={step.iconH}
          unoptimized
          className="max-h-8 w-auto opacity-80 drop-shadow-brand transition-transform duration-500 motion-safe:group-hover:scale-110"
        />
      </p>
      <h3 className="pt-0.75 font-heading text-lg/7 font-medium text-white">{step.title}</h3>
      <p className="text-sm text-body">{step.text}</p>
    </div>
  );
}
