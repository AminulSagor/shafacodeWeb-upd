'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateAdmin } from '@/app/(admin)/_lib/revalidate';
import { isValidDocId, type ActionResult } from '@/components/admin/shared/form-utils';

export async function setApplicationViewed(id: string, viewed: boolean): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id) || typeof viewed !== 'boolean') {
    return { success: false, error: 'Application not found.' };
  }
  try {
    const ref = db.collection('apply-jobs').doc(id);
    if (!(await ref.get()).exists) return { success: false, error: 'Application not found.' };
    await ref.update({ isViewed: viewed });
    revalidateAdmin();
    return { success: true };
  } catch (error) {
    console.error('Error updating application:', error);
    return { success: false, error: 'Could not update the application.' };
  }
}

export async function deleteApplication(id: string): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) return { success: false, error: 'Application not found.' };
  try {
    await db.collection('apply-jobs').doc(id).delete();
    revalidateAdmin();
    return { success: true };
  } catch (error) {
    console.error('Error deleting application:', error);
    return { success: false, error: 'Could not delete the application.' };
  }
}
