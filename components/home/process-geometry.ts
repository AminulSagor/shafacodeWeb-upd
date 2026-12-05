/**
 * Geometry for the home page process diagram (Figma Old Design, node
 * 1:520, 1024 x 576). The six legs are the exact Figma curves (vector 1:602,
 * placed at 255,77), resampled by arc length so a wave can travel down them.
 * Pure math: the server renders the same first frame the client animates.
 */

export type Pt = { x: number; y: number };

export const VIEW = { w: 1024, h: 576 } as const;
export const HUB: Pt = { x: 512, y: 288 };
const ORIGIN: Pt = { x: 255, y: 77 };

/** Hub to card, in card order: Discovery, Planning, UI Design, Development, Testing, Launch. */
const FIGMA_LEGS = [
  'M171.998 168.165C149.998 175.165 121.33 181.157 115.998 151.165C111.998 128.665 107.498 108.165 67.9982 108.165',
  'M251.998 116.165C239.498 101.331 219.398 65.5645 238.998 41.1645C263.498 10.6645 323.998 33.1645 335.498 0.164538',
  'M345.498 172.665C353.498 160.498 375.098 139.665 397.498 153.665C425.498 171.165 408.498 218.665 462.998 212.165',
  'M328.998 276.165C342.165 264.331 372.598 248.765 388.998 281.165C409.498 321.665 444.498 284.165 452.498 315.665',
  'M251.998 306.665C261.498 321.831 273.998 356.365 247.998 373.165C215.498 394.165 171.998 369.665 171.998 435.165',
  'M165.498 236.665C153.332 225.331 121.598 210.865 91.9982 243.665C54.9982 284.665 3.99819 272.165 0.498188 231.165',
];

/** Card boxes as percentages of the 1024 x 576 canvas (Figma insets). */
export const CARD_BOXES = [
  { left: 12.3, top: 1.83 },
  { left: 57.52, top: 1.83 },
  { left: 70, top: 33.78 },
  { left: 59.47, top: 68.15 },
  { left: 16.6, top: 64.5 },
  { left: 0, top: 34.12 },
] as const;

export const SAMPLES = 48;

function cubic(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return { x: a * p0.x + b * p1.x + c * p2.x + d * p3.x, y: a * p0.y + b * p1.y + c * p2.y + d * p3.y };
}

/** Parses an absolute "M x y C ..." chain and resamples it evenly by length. */
function sampleLeg(d: string): Pt[] {
  const n = d.match(/-?\d*\.?\d+/g)!.map(Number);
  const pts: Pt[] = [];
  let p0 = { x: n[0] + ORIGIN.x, y: n[1] + ORIGIN.y };
  for (let i = 2; i + 5 < n.length; i += 6) {
    const p1 = { x: n[i] + ORIGIN.x, y: n[i + 1] + ORIGIN.y };
    const p2 = { x: n[i + 2] + ORIGIN.x, y: n[i + 3] + ORIGIN.y };
    const p3 = { x: n[i + 4] + ORIGIN.x, y: n[i + 5] + ORIGIN.y };
    for (let k = pts.length ? 1 : 0; k <= 60; k++) pts.push(cubic(p0, p1, p2, p3, k / 60));
    p0 = p3;
  }
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const total = len[len.length - 1];
  const out: Pt[] = [];
  let j = 1;
  for (let k = 0; k <= SAMPLES; k++) {
    const target = (k / SAMPLES) * total;
    while (j < len.length - 1 && len[j] < target) j++;
    const f = (target - len[j - 1]) / (len[j] - len[j - 1] || 1);
    out.push({ x: pts[j - 1].x + (pts[j].x - pts[j - 1].x) * f, y: pts[j - 1].y + (pts[j].y - pts[j - 1].y) * f });
  }
  return out;
}

export const LEGS: Pt[][] = FIGMA_LEGS.map(sampleLeg);

/** Card width in canvas units (each card is a quarter of the canvas). */
const CARD_W = VIEW.w / 4;
/** Card height the Figma legs were drawn for. */
const DESIGN_CARD_H = 176;
/** Card height used for the first (server) frame, before cards are measured. */
export const REST_CARD_H = 127;

/**
 * Where each leg meets its card, as a fraction of the card's width and
 * height, taken from the Figma end points. Keeping the fraction (not the
 * absolute point) lets the legs stay attached when the cards are shorter or
 * taller than in Figma.
 */
const LEG_ANCHORS: Pt[] = LEGS.map((leg, i) => {
  const end = leg[leg.length - 1];
  const left = (CARD_BOXES[i].left / 100) * VIEW.w;
  const top = (CARD_BOXES[i].top / 100) * VIEW.h;
  return { x: (end.x - left) / CARD_W, y: (end.y - top) / DESIGN_CARD_H };
});

/**
 * Offset that moves the end of leg `i` onto its card when the card is
 * `cardH` canvas units tall. Zero when the card has the Figma height.
 */
export function tipCorrection(i: number, cardH: number): Pt {
  const end = LEGS[i][LEGS[i].length - 1];
  const top = (CARD_BOXES[i].top / 100) * VIEW.h;
  const y = top + LEG_ANCHORS[i].y * cardH;
  return { x: 0, y: y - end.y };
}

/** Unit normals of a polyline (perpendicular to the local direction). */
export function normals(p: Pt[]): Pt[] {
  return p.map((_, i) => {
    const a = p[Math.max(0, i - 1)];
    const b = p[Math.min(p.length - 1, i + 1)];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const l = Math.hypot(dx, dy) || 1;
    return { x: -dy / l, y: dx / l };
  });
}

export const LEG_NORMALS = LEGS.map(normals);

const smooth = (s: number) => s * s * (3 - 2 * s);

export type LegState = {
  t: number;
  phase: number;
  /** Wave amplitude in canvas units. */
  amp: number;
  /** Card (tip) and hub (root) offsets in canvas units. */
  tip: Pt;
  root: Pt;
  /** Pointer the leg bends toward, and how strongly (0..1). */
  reach?: Pt | null;
  pull?: number;
};

/** Leg centre line for one frame: base curve + travelling wave + offsets. */
export function legPoints(i: number, s: LegState): Pt[] {
  const base = LEGS[i];
  const nrm = LEG_NORMALS[i];
  return base.map((b, k) => {
    const u = k / SAMPLES;
    const env = Math.pow(Math.sin(Math.PI * u), 0.9);
    const w = s.amp * env * Math.sin(u * Math.PI * 2.4 - s.t * 2.6 + s.phase);
    const tipW = smooth(u);
    let x = b.x + nrm[k].x * w + s.tip.x * tipW + s.root.x * (1 - tipW);
    let y = b.y + nrm[k].y * w + s.tip.y * tipW + s.root.y * (1 - tipW);
    if (s.reach && s.pull) {
      const k2 = s.pull * env * 0.22;
      x += (s.reach.x - x) * k2;
      y += (s.reach.y - y) * k2;
    }
    return { x, y };
  });
}

/** Closed outline of a leg that tapers from `w0` at the hub to `w1` at the tip. */
export function taper(p: Pt[], w0: number, w1: number): string {
  const n = normals(p);
  const left: string[] = [];
  const right: string[] = [];
  p.forEach((q, k) => {
    const h = (w0 + (w1 - w0) * (k / (p.length - 1))) / 2;
    left.push(`${(q.x + n[k].x * h).toFixed(1)} ${(q.y + n[k].y * h).toFixed(1)}`);
    right.push(`${(q.x - n[k].x * h).toFixed(1)} ${(q.y - n[k].y * h).toFixed(1)}`);
  });
  return `M${left.join('L')}L${right.reverse().join('L')}Z`;
}

/** Point at fraction `u` (0 hub, 1 tip) of a sampled leg. */
export function at(p: Pt[], u: number): Pt {
  const f = Math.min(0.9999, Math.max(0, u)) * (p.length - 1);
  const i = Math.floor(f);
  const r = f - i;
  return { x: p[i].x + (p[i + 1].x - p[i].x) * r, y: p[i].y + (p[i + 1].y - p[i].y) * r };
}
