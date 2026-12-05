import { db } from '@/db/firebase-admin';
import { requireAdminPage } from '@/lib/auth-server';
import { toIso } from '@/app/(admin)/_lib/queries';
import { isValidDocId } from '@/components/admin/shared/form-utils';
import { INQUIRY_STATUS_VALUES, type InquiryStatus } from '@/components/admin/inquiries/status';

/**
 * Contact form submissions saved by app/api/contact-mail/route.ts in the
 * `project-inquiries` collection. Admin only: never mark this file 'use server'.
 */

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
  package: string;
  attachments: string[];
  mailSent: boolean;
  status: InquiryStatus;
  createdAt: string;
  handledAt: string;
  updatedAt: string;
};

const str = (v: unknown) => (typeof v === 'string' ? v : '');

const toInquiry = (id: string, d: FirebaseFirestore.DocumentData | undefined): Inquiry => ({
  id,
  name: str(d?.name),
  email: str(d?.email),
  phone: str(d?.phone),
  company: str(d?.company),
  projectType: str(d?.projectType),
  budget: str(d?.budget),
  description: str(d?.description),
  package: str(d?.package),
  attachments: Array.isArray(d?.attachments) ? d.attachments.filter((a: unknown) => typeof a === 'string') : [],
  mailSent: Boolean(d?.mailSent),
  status: INQUIRY_STATUS_VALUES.includes(d?.status) ? d?.status : 'new',
  createdAt: toIso(d?.createdAt),
  handledAt: toIso(d?.handledAt),
  updatedAt: toIso(d?.updatedAt),
});

/** All inquiries, newest first. Throws on Firestore errors. */
export const getInquiries = async (): Promise<Inquiry[]> => {
  // Personal data: refuse to read without an admin session, wherever this is called from.
  await requireAdminPage();
  const snap = await db.collection('project-inquiries').get();
  return snap.docs
    .map((doc) => toInquiry(doc.id, doc.data()))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};

export const getInquiryById = async (id: string): Promise<Inquiry | null> => {
  // Personal data: refuse to read without an admin session, wherever this is called from.
  await requireAdminPage();
  if (!isValidDocId(id)) return null;
  const snap = await db.collection('project-inquiries').doc(id).get();
  return snap.exists ? toInquiry(snap.id, snap.data()) : null;
};
