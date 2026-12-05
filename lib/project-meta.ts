/**
 * Project category, tech tags and client name display. Pure helpers shared by
 * the admin project form and the public portfolio.
 */

export const projectCategories = [
  'Website',
  'Web App',
  'Mobile App',
  'SaaS Platform',
  'UI/UX Design',
  'Backend & API',
  'Web Game',
  'IoT & Embedded',
  'Custom Software',
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

/** A saved category, or '' when the value is not one of the list above. */
export const normalizeCategory = (value: unknown): ProjectCategory | '' => {
  const v = typeof value === 'string' ? value.trim() : '';
  return (projectCategories as readonly string[]).includes(v) ? (v as ProjectCategory) : '';
};

// Order matters: specific words first, so "Web App" is not read as a mobile
// app and "design and development of a website" is not read as UI/UX only.
const RULES: [RegExp, ProjectCategory][] = [
  [/\bui\s*\/?\s*ux\b/i, 'UI/UX Design'],
  [/\bback[\s-]?end\b|\bapi\b/i, 'Backend & API'],
  [/\bgame\b/i, 'Web Game'],
  [/\biot\b|embedded|firmware|sensor/i, 'IoT & Embedded'],
  [/\bsaas\b|subscription/i, 'SaaS Platform'],
  [/\bweb\s*app|platform|dashboard|portal/i, 'Web App'],
  [/\bmobile\b|\bapp\b|flutter|react\s+native|android|\bios\b/i, 'Mobile App'],
  [/website|wordpress|landing|e-?commerce|online store/i, 'Website'],
  [/\bdesign\b/i, 'UI/UX Design'],
];

/**
 * Category for a project that has none saved: read it from the title, then
 * from the summary. Projects saved before the category field existed get a
 * sensible label this way; set the field in the admin to override it.
 */
export const inferCategory = (title: string, summary = ''): string => {
  for (const text of [title, summary]) {
    const hit = RULES.find(([re]) => re.test(text));
    if (hit) return hit[1];
  }
  return 'Custom Software';
};

export const TECH_STACK_MAX = 8;
export const TECH_TAG_MAX_LENGTH = 30;

/** "Next.js, Firebase,  Flutter" -> ["Next.js", "Firebase", "Flutter"]. */
export const parseTechStack = (value: unknown): string[] => {
  const parts = Array.isArray(value)
    ? value
    : typeof value === 'string'
      ? value.split(',')
      : [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of parts) {
    if (typeof part !== 'string') continue;
    const item = part.trim().slice(0, TECH_TAG_MAX_LENGTH);
    const key = item.toLowerCase();
    if (!item || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
    if (out.length === TECH_STACK_MAX) break;
  }
  return out;
};

/**
 * Client names typed in all capitals ("MD. ZAHEDUL ALAM") are shown in title
 * case ("Md. Zahedul Alam") so every card reads the same. Short all-caps names
 * are kept, since they are usually acronyms (BRAC, IBM).
 */
export const displayClient = (name: string): string => {
  const n = name.trim();
  const letters = n.replace(/[^a-z]/gi, '');
  if (letters.length < 6 || n !== n.toUpperCase()) return n;
  return n
    .toLowerCase()
    .replace(/(^|[\s.\-/&(])([a-z])/g, (_, before: string, ch: string) => before + ch.toUpperCase());
};
