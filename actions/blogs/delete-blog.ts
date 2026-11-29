'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateContent } from '@/app/(admin)/_lib/revalidate';
import { isValidDocId, type ActionResult } from '@/components/admin/shared/form-utils';

export async function deleteBlog(id: string): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) return { success: false, error: 'Post not found.' };
  try {
    await db.collection('blogs').doc(id).delete();
    revalidateContent('blogs');
    return { success: true };
  } catch (error) {
    console.error('Error deleting blog:', error);
    return { success: false, error: 'Could not delete the post. Please try again.' };
  }
}
