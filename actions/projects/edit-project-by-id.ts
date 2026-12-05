'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateContent } from '@/app/(admin)/_lib/revalidate';
import { projectSchema } from '@/components/admin/projects/schema';
import { invalidResult, isValidDocId, type ActionResult } from '@/components/admin/shared/form-utils';
import { parseTechStack } from '@/lib/project-meta';

export async function updateProject(id: string, input: unknown): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) {
    return { success: false, error: 'Project not found.' };
  }

  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) return invalidResult(parsed.error);
  const v = parsed.data;

  try {
    const ref = db.collection('projects').doc(id);
    if (!(await ref.get()).exists) {
      return { success: false, error: 'This project was deleted.' };
    }
    await ref.update({
      title: v.title,
      summary: v.summary,
      description: v.description,
      client: v.client,
      status: v.status,
      contactEmail: v.contact,
      coverImage: v.coverImage,
      category: v.category,
      techStack: parseTechStack(v.techStack),
      updatedAt: new Date().toISOString(),
    });
    revalidateContent('projects');
    return { success: true };
  } catch (error) {
    console.error('Error updating project:', error);
    return { success: false, error: 'Could not save the project. Please try again.' };
  }
}
