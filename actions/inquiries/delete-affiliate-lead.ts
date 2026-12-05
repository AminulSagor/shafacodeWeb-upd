'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateAdmin } from '@/app/(admin)/_lib/revalidate';
import { isValidDocId, type ActionResult } from '@/components/admin/shared/form-utils';

export async function deleteAffiliateLead(id: string): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) return { success: false, error: 'Lead not found.' };
  try {
    await db.collection('affiliate-leads').doc(id).delete();
    revalidateAdmin();
    return { success: true };
  } catch (error) {
    console.error('Error deleting affiliate lead:', error);
    return { success: false, error: 'Could not delete the lead.' };
  }
}
