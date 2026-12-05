'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateContent } from '@/app/(admin)/_lib/revalidate';
import { projectSchema } from '@/components/admin/projects/schema';
import { invalidResult, type ActionResult } from '@/components/admin/shared/form-utils';
import { parseTechStack } from '@/lib/project-meta';

const createProject = async (input: unknown): Promise<ActionResult<{ id: string }>> => {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };

  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) return invalidResult(parsed.error);
  const v = parsed.data;

  try {
    const now = new Date().toISOString();
    const docRef = await db.collection('projects').add({
      title: v.title,
      summary: v.summary,
      description: v.description,
      client: v.client,
      status: v.status,
      contactEmail: v.contact,
      coverImage: v.coverImage,
      category: v.category,
      techStack: parseTechStack(v.techStack),
      createdAt: now,
      updatedAt: now,
    });
    revalidateContent('projects');
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating project:', error);
    return { success: false, error: 'Could not save the project. Please try again.' };
  }
};

export default createProject;
