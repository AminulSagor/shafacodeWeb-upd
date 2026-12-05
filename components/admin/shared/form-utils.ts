import * as z from 'zod';

/** Result returned by every admin server action. */
export type ActionResult<T extends object = object> =
  | ({ success: true } & T)
  | { success: false; error: string; fieldErrors?: Record<string, string> };

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** "Hello, World!" -> "hello-world". Returns '' for titles without latin letters or digits. */
export const slugify = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');

export const slugField = z
  .string()
  .trim()
  .min(1, 'Slug is required')
  .max(100, 'Slug must be at most 100 characters')
  .regex(SLUG_PATTERN, 'Use lowercase letters, numbers and single hyphens only');

/** First message per field, keyed by the top-level field name. */
export const fieldErrorsOf = (error: z.ZodError): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? '');
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
};

export const invalidResult = (error: z.ZodError) => ({
  success: false as const,
  error: 'Please fix the highlighted fields.',
  fieldErrors: fieldErrorsOf(error),
});

/** Supabase storage hosts our uploaded images may live on. */
const imageHosts = () => {
  const hosts = new Set(['ocectkchrhtbvthhwbtc.supabase.co']);
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (url) hosts.add(new URL(url).host);
  } catch {
    // ignore an invalid env value
  }
  return hosts;
};

/** True for '' or a public object URL in our Supabase storage. */
export const isAllowedImageUrl = (value: string) => {
  if (!value) return true;
  try {
    const url = new URL(value);
    const local = url.hostname === '127.0.0.1' || url.hostname === 'localhost';
    if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) return false;
    return (
      imageHosts().has(url.host) && url.pathname.startsWith('/storage/v1/object/public/')
    );
  } catch {
    return false;
  }
};

export const imageUrlField = z
  .string()
  .trim()
  .max(1000)
  .refine(isAllowedImageUrl, 'Image must be uploaded to the media storage');

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000; // Asia/Dhaka is UTC+6 all year

/**
 * "29 Nov 2026" (or "29 Nov 2026, 14:05") in Dhaka time, '' when missing or
 * invalid. Built by hand so server and browser output match (Intl month names
 * differ between Node and Chrome and caused hydration mismatches).
 */
export const formatDate = (iso: string | undefined | null, withTime = false) => {
  if (!iso) return '';
  const time = new Date(iso).getTime();
  if (Number.isNaN(time)) return '';
  const d = new Date(time + DHAKA_OFFSET_MS);
  const date = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  if (!withTime) return date;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date}, ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
};

/** Firestore document ids from the client: non-empty, no slashes, not "." or "..". */
export const isValidDocId = (id: unknown): id is string =>
  typeof id === 'string' &&
  id.length > 0 &&
  id.length <= 200 &&
  !id.includes('/') &&
  id !== '.' &&
  id !== '..' &&
  !/^__.*__$/.test(id);
