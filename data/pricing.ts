/**
 * Instant estimate (home "Budget Idea" section), the package comparison table
 * and the pricing questions (packages page). Ported from the new design; the
 * price ranges, timelines and support days are placeholders to confirm with
 * the owner.
 */
import type { BudgetValue, ProjectTypeValue } from './packages';

/** Estimator price table, BDT in thousands. */
export const projectTypes = [
  { id: 'website', label: 'Website', bdt: [80, 120], weeks: [3, 5] },
  { id: 'web-app', label: 'Web app', bdt: [90, 160], weeks: [6, 10] },
  { id: 'mobile-app', label: 'Mobile app', bdt: [120, 220], weeks: [8, 12] },
  { id: 'saas', label: 'SaaS', bdt: [200, 400], weeks: [10, 16] },
] as const;

export const estimatorFeatures = [
  { id: 'accounts', label: 'User accounts & roles', bdt: [15, 35] },
  { id: 'admin', label: 'Admin panel', bdt: [20, 40] },
  { id: 'payments', label: 'Payments', bdt: [15, 35] },
  { id: 'integrations', label: 'Integrations (API)', bdt: [10, 30] },
  { id: 'mobile', label: 'Mobile app', bdt: [60, 120] },
] as const;

export type ProjectTypeId = (typeof projectTypes)[number]['id'];
export type FeatureId = (typeof estimatorFeatures)[number]['id'];

export const isProjectTypeId = (v: unknown): v is ProjectTypeId =>
  projectTypes.some((p) => p.id === v);
export const isFeatureId = (v: unknown): v is FeatureId =>
  estimatorFeatures.some((f) => f.id === v);

/** BDT per USD for the secondary estimate. */
export const BDT_PER_USD = 120;

export function estimate(type: ProjectTypeId, features: readonly FeatureId[]) {
  const t = projectTypes.find((p) => p.id === type) ?? projectTypes[1];
  // A mobile app project already is the app: do not price it twice.
  const fs = estimatorFeatures.filter(
    (f) => features.includes(f.id) && !(type === 'mobile-app' && f.id === 'mobile')
  );
  const low = (t.bdt[0] + fs.reduce((s, f) => s + f.bdt[0], 0)) * 1000;
  const high = (t.bdt[1] + fs.reduce((s, f) => s + f.bdt[1], 0)) * 1000;
  const n = fs.length;
  const weeks = [Math.round(t.weeks[0] + n * 0.5), Math.round(t.weeks[1] + n * 1.5)] as const;
  const engineers = n >= 3 || type === 'saas' ? 2 : 1;
  const team = ['PM', 'Designer', `${engineers} engineer${engineers > 1 ? 's' : ''}`];
  if (fs.some((f) => f.id === 'mobile') || type === 'mobile-app') team.push('Mobile developer');
  return { low, high, weeks, team, features: fs };
}

export const formatBdtK = (n: number) => `${Math.round(n / 1000)}k`;

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
/** BDT amount as USD, rounded to the nearest $50. */
export const formatUsd = (bdt: number) => usd.format(Math.round(bdt / BDT_PER_USD / 50) * 50);

/**
 * An estimate as contact form defaults: the closest project type and budget
 * range, and a short brief the visitor can edit.
 */
export function estimateToInquiry(type: ProjectTypeId, features: readonly FeatureId[]) {
  const e = estimate(type, features);
  const label = projectTypes.find((p) => p.id === type)?.label ?? 'Project';
  // A mobile add-on on a web project, or a web admin panel for a mobile app,
  // makes it "App + Website".
  const projectType: ProjectTypeValue =
    type === 'mobile-app'
      ? features.includes('admin')
        ? 'app-website'
        : 'mobile-app'
      : features.includes('mobile')
        ? 'app-website'
        : type === 'website'
          ? 'website'
          : 'saas';
  const mid = (e.low + e.high) / 2;
  const budget: BudgetValue =
    mid < 80_000 ? 'under-80k' : mid < 150_000 ? '80k-150k' : mid < 300_000 ? '150k-300k' : '300k-plus';
  const must = e.features.map((f) => f.label).join(', ');
  const description = [
    `From the instant estimate: ${label}${must ? ` with ${must}` : ''}.`,
    `Estimated range ৳${formatBdtK(e.low)} to ৳${formatBdtK(e.high)}, ${e.weeks[0]} to ${e.weeks[1]} weeks.`,
    '',
    '',
  ].join('\n');
  return { projectType, budget, description };
}

/** true = included, false = not included, string = detail. Columns: Basic, App + Website, Premium. */
export const packageComparison: {
  feature: string;
  values: [string | boolean, string | boolean, string | boolean];
}[] = [
  { feature: 'UI/UX design', values: ['Basic', 'Full', 'Design system'] },
  { feature: 'Website', values: [true, true, true] },
  { feature: 'Mobile app', values: ['Simple app', true, true] },
  { feature: 'Admin panel', values: [false, 'Basic', 'Roles & permissions'] },
  { feature: 'API integrations', values: [false, true, true] },
  { feature: 'Payments', values: [false, 'Optional', true] },
  { feature: 'Testing & QA', values: ['Basic', true, 'Automated + manual'] },
  { feature: 'Post-launch support', values: ['14 days', '30 days', '60 days'] },
  { feature: 'Timeline', values: ['3 to 6 weeks', '8 to 14 weeks', '12 to 24 weeks'] },
];

export const pricingFaqs = [
  {
    q: 'Are these fixed prices?',
    a: 'They are starting prices. After a free consultation you get a fixed, itemised quote with milestones.',
  },
  {
    q: 'Do you design and develop both?',
    a: 'Yes. Our team covers UI/UX design, front-end, back-end, and deployment, so you work with one partner from idea to launch.',
  },
  {
    q: 'Will I own the source code?',
    a: 'Yes. Once the project is delivered and paid for, the source code and all related assets belong to you.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. We offer maintenance and support plans for bug fixes, updates, and new features after launch.',
  },
];
