'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateContent } from '@/app/(admin)/_lib/revalidate';
import { isValidDocId, type ActionResult } from '@/components/admin/shared/form-utils';

export async function deleteProject(id: string): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) {
    return { success: false, error: 'Project not found.' };
  }
  try {
    await db.collection('projects').doc(id).delete();
    revalidateContent('projects');
    return { success: true };
  } catch (error) {
    console.error('Error deleting project:', error);
    return { success: false, error: 'Could not delete the project. Please try again.' };
  }
}
