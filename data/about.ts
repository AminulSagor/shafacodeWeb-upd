import { site } from './site';

/**
 * About page content. Figma: Old Design > About Us Page (1:1315).
 * Icons are the exact Figma exports in /public/about (lime fill).
 */

export type Principle = {
  title: string;
  description: string;
  icon: { src: string; width: number; height: number };
  /** Where the lime glow sits inside the card (matches Figma per card). */
  glow: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
};

export const principles: Principle[] = [
  {
    title: 'Transparency',
    description: 'We keep every milestone, decision, and update clear.',
    icon: { src: '/about/transparency.svg', width: 22, height: 15 },
    glow: 'bottom-right',
  },
  {
    title: 'Ownership',
    description: 'Every team member takes responsibility for quality and delivery.',
    icon: { src: '/about/ownership.svg', width: 16, height: 20 },
    glow: 'bottom-left',
  },
  {
    title: 'Proactive Work Culture',
    description: 'We try to identify problems before they become delays.',
    icon: { src: '/about/proactive.svg', width: 16, height: 20 },
    glow: 'top-right',
  },
  {
    title: 'Long-Term Partnership',
    description: 'We build relationships, not just one-time projects.',
    icon: { src: '/about/partnership.svg', width: 22, height: 20 },
    glow: 'top-left',
  },
];

export const story = {
  paragraphs: [
    'ShafaCode started with a simple goal: to make software development more transparent, practical, and business friendly.',
    'Over time, we have worked across web, mobile, UI/UX, automation, SaaS, and IoT projects. We realized that the industry lacked a middle ground between rigid enterprise agencies and unreliable freelancers.',
  ],
  quote: 'Today, we are that middle ground. A reliable engine for your digital ambitions.',
};

export type TeamLink = { label: string; href: string };

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  /** Path to a real photo; when null the card shows initials. */
  photo: string | null;
  tags?: string[];
  links?: TeamLink[];
};

/** Founder card (Figma "CEO Section"). */
export const founder: TeamMember = {
  name: 'Sagor',
  role: 'CEO & Founder',
  bio: "Passionate about building scalable solutions and driving technological innovation. Sagor focuses on architecting resilient systems that power business growth, and his commitment to transparent, high-quality development forms the cornerstone of ShafaCode's engineering culture.",
  photo: null,
  links: [
    // Company page: say so on the button. Swap in the personal profile when ready.
    { label: 'ShafaCode on LinkedIn', href: site.linkedin },
  ],
};

/**
 * Team grid. NOTE: these names and roles are the placeholders from the Figma
 * mock. Replace them with the real team (and add photo and profile links)
 * before launch. Cards hide the link row when `links` is empty.
 */
/** Off until the real team replaces the placeholders below. */
export const SHOW_TEAM_GRID = false;

export const team: TeamMember[] = [
  {
    name: 'Jane Smith',
    role: 'Head of Design',
    bio: 'Focuses on user-centric high-fidelity UI and robust design systems that bridge the gap between human interaction and complex technical constraints.',
    photo: null,
    tags: ['#UI/UX', '#DesignSystems'],
  },
  {
    name: 'Alex Chen',
    role: 'Lead Developer',
    bio: 'Builds reliable backends and cloud infrastructure, and keeps a healthy code review culture across every project.',
    photo: null,
    tags: ['#Backend', '#Cloud'],
  },
  {
    name: 'Sarah Davis',
    role: 'Product Manager',
    bio: 'Runs agile delivery and keeps client communication clear, so every release ships on time and on scope.',
    photo: null,
    tags: ['#Agile', '#Product Design'],
  },
];

export const culture: {
  label: string;
  icon: { src: string; width: number; height: number };
}[] = [
  { label: 'Clear communication', icon: { src: '/about/communication.svg', width: 20, height: 20 } },
  { label: 'Design-first thinking', icon: { src: '/about/design-first.svg', width: 19, height: 18 } },
  { label: 'Clean development', icon: { src: '/about/clean-code.svg', width: 20, height: 12 } },
  { label: 'Regular updates', icon: { src: '/about/updates.svg', width: 18, height: 18 } },
  { label: 'Respect for deadlines', icon: { src: '/about/deadlines.svg', width: 20, height: 20 } },
  { label: 'Support after launch', icon: { src: '/about/support.svg', width: 20, height: 18 } },
];

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
