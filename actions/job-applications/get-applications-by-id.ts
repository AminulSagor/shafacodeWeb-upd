import { db } from '@/db/firebase-admin';
import { requireAdminPage } from '@/lib/auth-server';
import { isValidDocId } from '@/components/admin/shared/form-utils';
import { toApplicationSummary } from './get-applications';

export const getApplicationById = async (id: string) => {
  // Personal data: refuse to read without an admin session, wherever this is called from.
  await requireAdminPage();
  if (!isValidDocId(id)) return null;
  const snap = await db.collection('apply-jobs').doc(id).get();
  if (!snap.exists) return null;
  const data = snap.data();
  const text = (key: string) => (typeof data?.[key] === 'string' ? (data[key] as string) : '');
  return {
    ...toApplicationSummary(snap.id, data),
    coverLetter: text('coverLetter'),
    message: text('message'),
    location: text('location'),
    experience: text('experience'),
    expertise: text('expertise'),
    portfolioUrl: text('portfolioUrl'),
    linkedinUrl: text('linkedinUrl'),
    githubUrl: text('githubUrl'),
  };
};

export type ApplicationDetails = NonNullable<Awaited<ReturnType<typeof getApplicationById>>>;
