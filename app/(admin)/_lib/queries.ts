import { db } from '@/db/firebase-admin';
import { isValidDocId } from '@/components/admin/shared/form-utils';
import { normalizeCategory, parseTechStack } from '@/lib/project-meta';

/**
 * Admin-only reads. Unlike the public getters these throw on Firestore errors,
 * so the admin shows an error screen instead of a misleading empty list.
 */

type Data = FirebaseFirestore.DocumentData | undefined;

/** Firestore dates may be ISO strings, Dates or Timestamps. */
export const toIso = (value: unknown): string => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (value instanceof Date) return value.toISOString();
  const ts = value as { toDate?: () => Date };
  return typeof ts.toDate === 'function' ? ts.toDate().toISOString() : '';
};

const str = (value: unknown) => (typeof value === 'string' ? value : '');
const newestFirst = <T extends { createdAt: string; updatedAt: string }>(a: T, b: T) =>
  (b.createdAt || b.updatedAt).localeCompare(a.createdAt || a.updatedAt);

/* ---------------------------------- Projects --------------------------------- */

export type AdminProject = {
  id: string;
  title: string;
  summary: string;
  description: string;
  client: string;
  contact: string;
  coverImage: string;
  /** Empty when the public site works it out from the title. */
  category: string;
  /** Comma separated, as the form edits it. */
  techStack: string;
  status: 'in-progress' | 'delivered';
  createdAt: string;
  updatedAt: string;
};

const toProject = (id: string, d: Data): AdminProject => ({
  id,
  title: str(d?.title),
  summary: str(d?.summary),
  description: str(d?.description),
  client: str(d?.client),
  contact: str(d?.contactEmail) || str(d?.contact),
  coverImage: str(d?.coverImage),
  category: normalizeCategory(d?.category),
  techStack: parseTechStack(d?.techStack).join(', '),
  status: d?.status === 'delivered' ? 'delivered' : 'in-progress',
  createdAt: toIso(d?.createdAt),
  updatedAt: toIso(d?.updatedAt),
});

export const listProjects = async () => {
  const snap = await db.collection('projects').get();
  return snap.docs.map((doc) => toProject(doc.id, doc.data())).sort(newestFirst);
};

export const getProject = async (id: string) => {
  if (!isValidDocId(id)) return null;
  const snap = await db.collection('projects').doc(id).get();
  return snap.exists ? toProject(snap.id, snap.data()) : null;
};

/* ----------------------------------- Blogs ----------------------------------- */

export type AdminBlog = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
};

const toBlog = (id: string, d: Data): AdminBlog => ({
  id,
  title: str(d?.title),
  slug: str(d?.slug),
  category: str(d?.category),
  excerpt: str(d?.excerpt),
  content: str(d?.content),
  coverImage: str(d?.coverImage),
  author: typeof d?.author === 'string' ? d.author : str(d?.author?.name),
  isFeatured: Boolean(d?.isFeatured),
  createdAt: toIso(d?.createdAt),
  updatedAt: toIso(d?.updatedAt),
});

export const listBlogs = async () => {
  const snap = await db.collection('blogs').get();
  return snap.docs.map((doc) => toBlog(doc.id, doc.data())).sort(newestFirst);
};

export const getBlog = async (id: string) => {
  if (!isValidDocId(id)) return null;
  const snap = await db.collection('blogs').doc(id).get();
  return snap.exists ? toBlog(snap.id, snap.data()) : null;
};

/* ------------------------------------ Jobs ----------------------------------- */

export type AdminJob = {
  id: string;
  title: string;
  slug: string;
  department: string;
  type: string;
  compensation: string;
  location: string;
  jobDescription: string;
  createdAt: string;
  updatedAt: string;
};

const toJob = (id: string, d: Data): AdminJob => ({
  id,
  title: str(d?.title),
  slug: str(d?.slug),
  department: str(d?.department),
  type: str(d?.type),
  compensation: str(d?.compensation),
  location: str(d?.location),
  // Very old docs used `description`.
  jobDescription: str(d?.jobDescription) || str(d?.description),
  createdAt: toIso(d?.createdAt),
  updatedAt: toIso(d?.updatedAt),
});

export const listJobs = async () => {
  const snap = await db.collection('jobs').get();
  return snap.docs
    .map((doc) => toJob(doc.id, doc.data()))
    .sort((a, b) => newestFirst(a, b) || a.title.localeCompare(b.title));
};

export const getJob = async (id: string) => {
  if (!isValidDocId(id)) return null;
  const snap = await db.collection('jobs').doc(id).get();
  return snap.exists ? toJob(snap.id, snap.data()) : null;
};
