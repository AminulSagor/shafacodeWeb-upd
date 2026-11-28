'use client';

import * as React from 'react';
import { LazyMotion, animate, domMax, m, useMotionValue, type MotionValue } from 'motion/react';
import { Pause, Play } from 'lucide-react';

import { processSteps } from '@/content/process';
import { ANCHORS, BOX, CORE, LEG_AMP, LEG_PHASES, LEG_SUCKERS, NODES, legShape, type Pt } from './geometry';
import { CoreDisc, DragHint, Rings, StepCard } from './parts';

const SPRING = { type: 'spring', stiffness: 160, damping: 11 } as const;
const LIMIT = 120;
const CONSTRAINTS = { left: -LIMIT, right: LIMIT, top: -LIMIT, bottom: LIMIT };
/** Pointer distance (px) at which a leg starts reaching for it. */
const REACH = 230;

type XY = { x: MotionValue<number>; y: MotionValue<number> };

function springHome(v: XY) {
  animate(v.x, 0, SPRING);
  animate(v.y, 0, SPRING);
}

const restLegs = ANCHORS.map((a, i) => legShape(CORE, a, { t: 0, phase: LEG_PHASES[i], amp: LEG_AMP }));

/**
 * Kinetic Core (Figma 39:3460). The six legs slither like an octopus: a
 * travelling wave runs down each tapered leg, a leg whips when its card is
 * dragged, reaches for the pointer when it comes close, and grips (thicker,
 * suckers pulsing toward the card) while its stage is hovered or focused.
 * Drag the core or any stage; everything springs back on release. One
 * animation frame loop writes the SVG directly (no React re-render per frame),
 * and it stops while off screen or paused.
 */
export function KineticCore() {
  const hub = { x: useMotionValue(0), y: useMotionValue(0) };
  const nodes: XY[] = [
    { x: useMotionValue(0), y: useMotionValue(0) },
    { x: useMotionValue(0), y: useMotionValue(0) },
    { x: useMotionValue(0), y: useMotionValue(0) },
    { x: useMotionValue(0), y: useMotionValue(0) },
    { x: useMotionValue(0), y: useMotionValue(0) },
    { x: useMotionValue(0), y: useMotionValue(0) },
  ];
  const [active, setActive] = React.useState<number | null>(null);
  const [focusIndex, setFocusIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const items = React.useRef<(HTMLLIElement | null)[]>([]);
  const root = React.useRef<HTMLDivElement>(null);
  const glows = React.useRef<(SVGPathElement | null)[]>([]);
  const lines = React.useRef<(SVGPathElement | null)[]>([]);
  const suckers = React.useRef<(SVGCircleElement | null)[][]>(ANCHORS.map(() => []));

  // Live values the frame loop reads without re-rendering.
  const live = React.useRef({ active: null as number | null, paused: false, pointer: null as Pt | null, dragging: false });
  React.useEffect(() => {
    live.current.active = active;
    live.current.paused = paused;
  }, [active, paused]);

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const n = ANCHORS.length;
    const pull = new Array<number>(n).fill(0);
    const energy = new Array<number>(n).fill(0);
    const grip = new Array<number>(n).fill(0); // 0 at rest, 1 gripping (eased)
    const last = nodes.map((v) => ({ x: v.x.get(), y: v.y.get() }));
    let lastHub = { x: hub.x.get(), y: hub.y.get() };
    let t = 0;
    let prev = 0;
    let raf = 0;
    let visible = false;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0;
      prev = now;
      const L = live.current;
      if (!L.paused) t += dt;
      const h = { x: CORE.x + hub.x.get(), y: CORE.y + hub.y.get() };
      const hubSpeed = dt ? Math.hypot(h.x - CORE.x - lastHub.x, h.y - CORE.y - lastHub.y) / dt : 0;
      lastHub = { x: hub.x.get(), y: hub.y.get() };

      for (let i = 0; i < n; i++) {
        const o = { x: nodes[i].x.get(), y: nodes[i].y.get() };
        const speed = dt ? Math.hypot(o.x - last[i].x, o.y - last[i].y) / dt : 0;
        last[i] = o;
        const anchor = { x: ANCHORS[i].x + o.x, y: ANCHORS[i].y + o.y };
        // Whip: drag speed pumps energy into the wave, which then calms down.
        const kick = Math.min(1, Math.max(speed, hubSpeed * 0.6) / 900);
        energy[i] = Math.max(kick, energy[i] - dt * 0.9);

        // Reach: bend toward a nearby pointer (not while dragging).
        let target = 0;
        if (L.pointer && !L.dragging) {
          const mid = { x: (h.x + anchor.x) / 2, y: (h.y + anchor.y) / 2 };
          const d = Math.hypot(L.pointer.x - mid.x, L.pointer.y - mid.y);
          target = Math.max(0, 1 - d / REACH);
        }
        pull[i] += (target - pull[i]) * Math.min(1, dt * 5);
        grip[i] += ((L.active === i ? 1 : 0) - grip[i]) * Math.min(1, dt * 8);
        const g = grip[i];

        const shape = legShape(h, anchor, {
          t,
          phase: LEG_PHASES[i],
          amp: LEG_AMP * (1 - 0.45 * g) * (1 + energy[i] * 2.4),
          thick: 1 + 0.45 * g,
          reach: L.pointer,
          pull: pull[i],
        });
        glows.current[i]?.setAttribute('d', shape.glow);
        lines.current[i]?.setAttribute('d', shape.line);
        shape.suckers.forEach((s, k) => {
          const c = suckers.current[i][k];
          if (!c) return;
          // Gripping: a pulse runs down the suckers toward the card (frozen while paused).
          const pulse = 1 + 0.45 * g * Math.max(0, Math.sin(t * 7 - k * 0.9));
          c.setAttribute('cx', s.x.toFixed(1));
          c.setAttribute('cy', s.y.toFixed(1));
          c.setAttribute('r', (s.r * pulse * (1 + 0.07 * g)).toFixed(2));
        });
      }
    };

    const start = () => {
      if (raf || !visible || document.hidden) return;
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

    const onMove = (e: PointerEvent) => {
      // Mouse and pen only: a finger has no hover, so a tap would pin the reach.
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      live.current.pointer = { x: ((e.clientX - r.left) / r.width) * BOX.w, y: ((e.clientY - r.top) / r.height) * BOX.h };
    };
    const onLeave = () => (live.current.pointer = null);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
    // Motion values are stable for the component's life.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const n = processSteps.length;
    let next = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    else return;
    e.preventDefault();
    setFocusIndex(next);
    items.current[next]?.focus();
  };

  const dragProps = {
    drag: true,
    dragElastic: 0.2,
    dragMomentum: false,
    dragConstraints: CONSTRAINTS,
    onDragStart: () => (live.current.dragging = true),
  } as const;

  return (
    <LazyMotion features={domMax} strict>
      <div ref={root} className="relative mx-auto h-190 w-310 select-none">
        <Rings />
        <svg aria-hidden viewBox={`0 0 ${BOX.w} ${BOX.h}`} className="pointer-events-none absolute inset-0 size-full overflow-visible">
          {restLegs.map((leg, i) => (
            <g key={i}>
              <path
                ref={(el) => {
                  glows.current[i] = el;
                }}
                d={leg.glow}
                fill="var(--action-primary)"
                fillOpacity={active === i ? 0.3 : 0.16}
              />
              <path
                ref={(el) => {
                  lines.current[i] = el;
                }}
                d={leg.line}
                fill="var(--action-primary)"
              />
              {leg.suckers.map((s, k) => (
                <circle
                  key={LEG_SUCKERS[k].s}
                  ref={(el) => {
                    suckers.current[i][k] = el;
                  }}
                  cx={s.x}
                  cy={s.y}
                  r={s.r}
                  fill="var(--action-primary)"
                />
              ))}
            </g>
          ))}
        </svg>

        <m.div
          aria-hidden
          className="absolute top-68 left-123 size-64 rounded-full border border-line-brand bg-brand-soft"
          style={{ x: hub.x, y: hub.y }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.15, 0.5] }}
          transition={{ duration: 1.6, repeat: 2, ease: 'easeInOut' }}
        />
        <m.div
          className="absolute top-76 left-131 cursor-grab rounded-full active:cursor-grabbing"
          style={{ x: hub.x, y: hub.y }}
          {...dragProps}
          onDragEnd={() => {
            live.current.dragging = false;
            springHome(hub);
          }}
          whileDrag={{ scale: 1.04 }}
        >
          <CoreDisc />
        </m.div>

        <ol aria-label="Process stages">
          {processSteps.map((step, i) => (
            <m.li
              key={step.title}
              ref={(el) => {
                items.current[i] = el;
              }}
              tabIndex={focusIndex === i ? 0 : -1}
              aria-current={active === i ? 'step' : undefined}
              className="absolute cursor-grab rounded-md focus-visible:focus-ring active:cursor-grabbing"
              style={{ left: NODES[i].x, top: NODES[i].y, width: NODES[i].w, x: nodes[i].x, y: nodes[i].y }}
              {...dragProps}
              onDragEnd={() => {
                live.current.dragging = false;
                springHome(nodes[i]);
              }}
              whileDrag={{ scale: 1.03, zIndex: 10 }}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive((a) => (a === i ? null : a))}
              onFocus={() => {
                setActive(i);
                setFocusIndex(i);
              }}
              onBlur={() => setActive((a) => (a === i ? null : a))}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <StepCard step={step} index={i} active={active === i} />
            </m.li>
          ))}
        </ol>
        <DragHint label="Drag any stage" />
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="absolute right-4 bottom-4.5 flex h-8.5 items-center gap-2 rounded-full border border-line bg-canvas px-3.5 type-mono-xs text-fg-muted transition-colors duration-(--duration-base) hover:text-fg focus-visible:focus-ring"
        >
          {paused ? <Play className="size-3.5 text-icon-brand" aria-hidden /> : <Pause className="size-3.5 text-icon-brand" aria-hidden />}
          {paused ? 'Play motion' : 'Pause motion'}
        </button>
      </div>
    </LazyMotion>
  );
}
