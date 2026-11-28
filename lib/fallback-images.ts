/**
 * Local stand-in images for CMS items whose cover is missing or no longer
 * loads (legacy case studies never had one; old uploads can disappear).
 * Same lime-accented studio style as the rest of the site.
 */
const POOL = [
  '/images/blog/plan-an-mvp.jpg',
  '/images/blog/website-vs-web-app.jpg',
  '/images/blog/business-automation.jpg',
  '/images/blog/ux-before-dev.jpg',
  '/images/blog/mobile-vs-web.jpg',
  '/images/about/team-planning.jpg',
  '/images/blog/before-hiring-agency.jpg',
  '/images/blog/software-cost-bangladesh.jpg',
] as const;

const BY_SERVICE: Record<string, string> = {
  'web-application-development': '/images/blog/website-vs-web-app.jpg',
  'wordpress-development': '/images/blog/website-vs-web-app.jpg',
  'mobile-app-development': '/images/blog/mobile-vs-web.jpg',
  'saas-development': '/images/blog/plan-an-mvp.jpg',
  'ui-ux-design': '/images/blog/ux-before-dev.jpg',
  'custom-software-development': '/images/blog/business-automation.jpg',
  'iot-embedded-systems': '/images/blog/business-automation.jpg',
};

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * Stand-in images for a list of items, given oldest first, keyed by `key`.
 * No two items share an image until the pool runs out (then a new round
 * starts). The service image is used when it is still free, otherwise the
 * pool from a position set by the key. Oldest first means publishing a new
 * item never changes the image of an existing one.
 */
export function assignStandIns(items: { key: string; services?: readonly string[] }[]) {
  const out = new Map<string, string>();
  let used = new Set<string>();
  for (const { key, services = [] } of items) {
    if (used.size >= POOL.length) used = new Set();
    const start = hash(key) % POOL.length;
    const candidates = [
      ...services.map((s) => BY_SERVICE[s]).filter(Boolean),
      ...POOL.map((_, i) => POOL[(start + i) % POOL.length]),
    ];
    const pick = candidates.find((c) => !used.has(c)) ?? POOL[start];
    used.add(pick);
    out.set(key, pick);
  }
  return out;
}
