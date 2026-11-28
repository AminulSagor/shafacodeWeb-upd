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
 * A stand-in image for an item, stable across publishes: by service when one
 * matches, otherwise picked from the pool by the item's key. `avoid` (the
 * previous item's image) keeps neighbours in a list from repeating.
 */
export function fallbackImage(key: string, services: readonly string[] = [], avoid?: string) {
  const byService = services.map((s) => BY_SERVICE[s]).find(Boolean);
  if (byService && byService !== avoid) return byService;
  let i = hash(key) % POOL.length;
  if (POOL[i] === avoid) i = (i + 1) % POOL.length;
  return POOL[i];
}
