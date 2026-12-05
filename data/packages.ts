/**
 * Packages (pricing) content and the contact form options that depend on it.
 * Figma: Old Design > Pricing Page (1:1175) and Contact Page (1:1048).
 * Amounts and features come from the Figma frame.
 */

export type PackageId = 'basic' | 'app-web' | 'premium';

export type ProjectTypeValue =
  | 'website'
  | 'mobile-app'
  | 'app-website'
  | 'saas'
  | 'custom-software'
  | 'iot'
  | 'wordpress'
  | 'ui-ux'
  | 'other';

export type BudgetValue =
  | 'under-80k'
  | '80k-150k'
  | '150k-300k'
  | '300k-plus'
  | 'not-sure';

export type Package = {
  id: PackageId;
  name: string;
  bestFor: string;
  price: string;
  features: string[];
  cta: string;
  popular?: boolean;
  /** Values the contact form preselects for /contact?package=<id>. */
  projectType?: ProjectTypeValue;
  budget: BudgetValue;
};

export const packages: Package[] = [
  {
    id: 'basic',
    name: 'Basic App or Website',
    bestFor:
      'Best for: Small businesses, personal brands, startups, and simple digital launches.',
    price: '৳80,000',
    features: [
      'Basic UI/UX design',
      'Website or app development',
      'Responsive layout',
      'Essential pages or screens',
      'Contact or inquiry form',
      'Basic deployment support',
    ],
    cta: 'Start Basic Project',
    budget: '80k-150k',
  },
  {
    id: 'app-web',
    name: 'App + Website',
    bestFor:
      'Best for: Businesses that need both a customer-facing website and a mobile app.',
    price: '৳150,000',
    features: [
      'Website design and development',
      'Mobile app design and development',
      'API integration',
      'Basic admin panel',
      'Database setup',
      'Testing and launch support',
    ],
    cta: 'Discuss App + Web',
    popular: true,
    projectType: 'app-website',
    budget: '150k-300k',
  },
  {
    id: 'premium',
    name: 'Premium Digital Product',
    bestFor:
      'Best for: SaaS platforms, marketplaces, dashboards, business automation, and scalable systems.',
    price: '৳300,000',
    features: [
      'Complete product planning',
      'Advanced UI/UX design system',
      'Frontend and backend development',
      'Admin dashboard & Role management',
      'API integrations',
      'Deployment and post-launch support',
    ],
    cta: 'Request Premium Quote',
    projectType: 'saas',
    budget: '300k-plus',
  },
];

export const projectTypeOptions: { value: ProjectTypeValue; label: string }[] = [
  { value: 'website', label: 'Website' },
  { value: 'mobile-app', label: 'Mobile app' },
  { value: 'app-website', label: 'App + Website' },
  { value: 'saas', label: 'SaaS or web platform' },
  { value: 'custom-software', label: 'Custom software' },
  { value: 'iot', label: 'IoT and embedded systems' },
  { value: 'wordpress', label: 'WordPress website' },
  { value: 'ui-ux', label: 'UI/UX design' },
  { value: 'other', label: 'Something else' },
];

export const budgetOptions: { value: BudgetValue; label: string }[] = [
  { value: 'under-80k', label: 'Below ৳80,000' },
  { value: '80k-150k', label: '৳80,000 to ৳150,000' },
  { value: '150k-300k', label: '৳150,000 to ৳300,000' },
  { value: '300k-plus', label: 'Above ৳300,000' },
  { value: 'not-sure', label: 'Not sure yet' },
];

export const getPackage = (id: string | undefined | null) =>
  packages.find((p) => p.id === id);
