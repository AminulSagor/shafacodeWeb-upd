/**
 * Kinetic Core geometry, in the 1240 by 760 Figma frame (44:5079).
 * Pure functions shared by the static (server) and the interactive diagram.
 */
export const BOX = { w: 1240, h: 760 };
export const CORE = { x: 620, y: 400, r: 96 };

/** Card rectangles for steps 01 to 06 (x, y, width). */
export const NODES = [
  { x: 32, y: 100, w: 236 },
  { x: 972, y: 100, w: 236 },
  { x: 1012, y: 370, w: 236 },
  { x: 782, y: 610, w: 236 },
  { x: 222, y: 610, w: 236 },
  { x: -8, y: 370, w: 236 },
] as const;

/** Where each tentacle ends behind its card. */
export const ANCHORS = [
  { x: 185, y: 160 },
  { x: 1055, y: 160 },
  { x: 1090, y: 429 },
  { x: 870, y: 645 },
  { x: 370, y: 645 },
  { x: 150, y: 429 },
] as const;

export type Pt = { x: number; y: number };

/** Cubic Bezier from the core edge (radially out) into the card (horizontally). */
export function tentacle(hub: Pt, anchor: Pt) {
  const dx = anchor.x - hub.x;
  const dy = anchor.y - hub.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const p0 = { x: hub.x + ux * CORE.r, y: hub.y + uy * CORE.r };
  const d = len - CORE.r;
  const c1 = { x: p0.x + ux * d * 0.38, y: p0.y + uy * d * 0.38 };
  const c2 = { x: anchor.x - Math.sign(dx || 1) * d * 0.5, y: anchor.y };
  return { p0, c1, c2, p3: anchor };
}

export function pathD(t: ReturnType<typeof tentacle>) {
  const f = (n: number) => n.toFixed(1);
  return `M${f(t.p0.x)} ${f(t.p0.y)} C${f(t.c1.x)} ${f(t.c1.y)} ${f(t.c2.x)} ${f(t.c2.y)} ${f(t.p3.x)} ${f(t.p3.y)}`;
}

export function pointAt(t: ReturnType<typeof tentacle>, s: number): Pt {
  const u = 1 - s;
  const a = u * u * u;
  const b = 3 * u * u * s;
  const c = 3 * u * s * s;
  const e = s * s * s;
  return {
    x: a * t.p0.x + b * t.c1.x + c * t.c2.x + e * t.p3.x,
    y: a * t.p0.y + b * t.c1.y + c * t.c2.y + e * t.p3.y,
  };
}


/* ------------------------------------------------------------------ */
/* Living legs: a tapered body with a travelling wave along the curve. */
/* ------------------------------------------------------------------ */

const LEG_SAMPLES = 30;

export type LegMotion = {
  /** Seconds; drives the travelling wave. */
  t: number;
  /** Phase offset so the six legs never move in step. */
  phase: number;
  /** Sideways wave amplitude in px. */
  amp: number;
  /** Body thickness multiplier (1 at rest, more when hovered). */
  thick?: number;
  /** A point the leg bends toward (the pointer), with a 0 to 1 pull. */
  reach?: Pt | null;
  pull?: number;
};

export type LegShape = { glow: string; line: string; suckers: { x: number; y: number; r: number }[] };

/** Sucker positions along the leg (0 at the core, 1 at the card) and their radius at rest. */
export const LEG_SUCKERS = [
  { s: 0.13, r: 4.4 },
  { s: 0.25, r: 3.9 },
  { s: 0.37, r: 3.5 },
  { s: 0.49, r: 3.1 },
  { s: 0.61, r: 2.7 },
  { s: 0.73, r: 2.3 },
  { s: 0.84, r: 1.9 },
] as const;

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const f1 = (n: number) => n.toFixed(1);

/** Smooth closed outline through the points (midpoint quadratic curves). */
function smooth(points: Pt[]) {
  let d = `M${f1(points[0].x)} ${f1(points[0].y)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const n = points[i + 1];
    d += ` Q${f1(p.x)} ${f1(p.y)} ${f1((p.x + n.x) / 2)} ${f1((p.y + n.y) / 2)}`;
  }
  const last = points[points.length - 1];
  return `${d} L${f1(last.x)} ${f1(last.y)}`;
}

/**
 * One leg from the core to its card. The base and the tip stay put (the leg
 * is rooted in the core and grips the card); the middle slithers with two
 * travelling waves and bends toward `reach`. Deterministic for a given input,
 * so the server render and the first client frame match.
 */
export function legShape(hub: Pt, anchor: Pt, m: LegMotion): LegShape {
  const base = tentacle(hub, anchor);
  const pts: Pt[] = [];
  for (let i = 0; i < LEG_SAMPLES; i++) {
    const s = i / (LEG_SAMPLES - 1);
    const p = pointAt(base, s);
    const a = pointAt(base, Math.max(0, s - 0.01));
    const b = pointAt(base, Math.min(1, s + 0.01));
    const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = -(b.y - a.y) / tl;
    const ny = (b.x - a.x) / tl;
    // Zero at both ends, strongest a little before the middle.
    const env = Math.sin(Math.PI * s) * (1 - 0.3 * s);
    const wave =
      m.amp * env * (Math.sin(Math.PI * 2 * 1.15 * s - m.t * 1.7 + m.phase) + 0.32 * Math.sin(Math.PI * 2 * 2.4 * s - m.t * 2.9 + m.phase * 1.7));
    let x = p.x + nx * wave;
    let y = p.y + ny * wave;
    if (m.reach && m.pull) {
      const k = m.pull * env * env * 0.34;
      const dx = (m.reach.x - x) * k;
      const dy = (m.reach.y - y) * k;
      const len = Math.hypot(dx, dy);
      const cap = 46 * env;
      const sc = len > cap ? cap / len : 1;
      x += dx * sc;
      y += dy * sc;
    }
    pts.push({ x, y });
  }

  const thick = m.thick ?? 1;
  const side = (half: (s: number) => number) => {
    const left: Pt[] = [];
    const right: Pt[] = [];
    for (let i = 0; i < pts.length; i++) {
      const s = i / (pts.length - 1);
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const nx = -(b.y - a.y) / tl;
      const ny = (b.x - a.x) / tl;
      const h = half(s) * thick;
      left.push({ x: pts[i].x + nx * h, y: pts[i].y + ny * h });
      right.push({ x: pts[i].x - nx * h, y: pts[i].y - ny * h });
    }
    return `${smooth([...left, ...right.reverse()])} Z`;
  };

  const at = (s: number) => {
    const k = s * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(k));
    const r = k - i;
    return { x: lerp(pts[i].x, pts[i + 1].x, r), y: lerp(pts[i].y, pts[i + 1].y, r) };
  };

  return {
    glow: side((s) => lerp(8, 1.8, s)),
    line: side((s) => lerp(2.6, 0.8, s)),
    suckers: LEG_SUCKERS.map((k) => ({ ...at(k.s), r: k.r })),
  };
}

/** Rest pose used by the server render and as the first client frame. */
export const LEG_PHASES = [0, 2.1, 4.2, 1.05, 3.15, 5.25] as const;
export const LEG_AMP = 12;
