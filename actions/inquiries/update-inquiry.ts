'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateAdmin } from '@/app/(admin)/_lib/revalidate';
import { isValidDocId, type ActionResult } from '@/components/admin/shared/form-utils';
import {
  INQUIRY_STATUS_VALUES,
  isHandled,
  type InquiryStatus,
} from '@/components/admin/inquiries/status';

export async function setInquiryStatus(id: string, status: InquiryStatus): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id) || !INQUIRY_STATUS_VALUES.includes(status)) {
    return { success: false, error: 'Invalid request.' };
  }
  try {
    const ref = db.collection('project-inquiries').doc(id);
    const snap = await ref.get();
    if (!snap.exists) return { success: false, error: 'This inquiry was deleted.' };
    const now = new Date().toISOString();
    const handledBefore = typeof snap.data()?.handledAt === 'string' && snap.data()?.handledAt;
    await ref.update({
      status,
      updatedAt: now,
      // First time it is handled: used for the average response time.
      handledAt: isHandled(status) ? handledBefore || now : null,
    });
    revalidateAdmin();
    return { success: true };
  } catch (error) {
    console.error('Error updating inquiry:', error);
    return { success: false, error: 'Could not update the inquiry.' };
  }
}

export async function deleteInquiry(id: string): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) return { success: false, error: 'Inquiry not found.' };
  try {
    await db.collection('project-inquiries').doc(id).delete();
    revalidateAdmin();
    return { success: true };
  } catch (error) {
    console.error('Error deleting inquiry:', error);
    return { success: false, error: 'Could not delete the inquiry.' };
  }
}
