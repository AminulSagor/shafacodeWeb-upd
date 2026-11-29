import { db } from '@/db/firebase-admin';
import { requireAdminPage } from '@/lib/auth-server';
import { toIso } from '@/app/(admin)/_lib/queries';

/** Admin list of job applications (collection `apply-jobs`), newest first. */

export type ApplicationSummary = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  jobTitle: string;
  resumeUrl: string;
  resumeName: string;
  isViewed: boolean;
  slug: string;
  createdAt: string;
};

export const toApplicationSummary = (
  id: string,
  data: FirebaseFirestore.DocumentData | undefined,
): ApplicationSummary => ({
  id,
  name: data?.fullName || '',
  email: data?.email || '',
  phone: data?.phone || '',
  subject: data?.subject || '',
  jobTitle: data?.jobTitle || '',
  resumeUrl: data?.resumeUrl || '',
  resumeName: data?.resumeName || '',
  isViewed: Boolean(data?.isViewed),
  slug: data?.slug || '',
  createdAt: toIso(data?.createdAt),
});

/** Throws on Firestore errors so the admin shows an error instead of an empty list. */
export const getJobApplications = async (): Promise<ApplicationSummary[]> => {
  // Personal data: refuse to read without an admin session, wherever this is called from.
  await requireAdminPage();
  const snapshot = await db.collection('apply-jobs').get();
  return snapshot.docs
    .map((doc) => toApplicationSummary(doc.id, doc.data()))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};
