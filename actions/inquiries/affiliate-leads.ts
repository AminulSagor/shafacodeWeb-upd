import { db } from '@/db/firebase-admin';
import { requireAdminPage } from '@/lib/auth-server';
import { toIso } from '@/app/(admin)/_lib/queries';

/** Partner leads saved by app/api/affiliate-lead-mail/route.ts. Admin only. */

export type AffiliateLead = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
};

const str = (v: unknown) => (typeof v === 'string' ? v : '');

export const getAffiliateLeads = async (): Promise<AffiliateLead[]> => {
  // Personal data: refuse to read without an admin session, wherever this is called from.
  await requireAdminPage();
  const snap = await db.collection('affiliate-leads').get();
  return snap.docs
    .map((doc) => {
      const d = doc.data();
      return {
        id: doc.id,
        fullName: str(d.fullName),
        email: str(d.email),
        phone: str(d.phone),
        message: str(d.message),
        createdAt: toIso(d.createdAt),
      };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};
