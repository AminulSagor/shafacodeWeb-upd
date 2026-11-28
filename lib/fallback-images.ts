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

/** A stand-in image: by service when one matches, otherwise rotating by position so neighbours differ. */
export function fallbackImage(index: number, services: readonly string[] = []) {
  for (const s of services) if (BY_SERVICE[s]) return BY_SERVICE[s];
  return POOL[((index % POOL.length) + POOL.length) % POOL.length];
}
