'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateContent } from '@/app/(admin)/_lib/revalidate';
import { slugTaken } from '@/app/(admin)/_lib/slug';
import { jobSchema } from '@/components/admin/jobs/schema';
import { invalidResult, type ActionResult } from '@/components/admin/shared/form-utils';

const createJob = async (input: unknown): Promise<ActionResult<{ id: string }>> => {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };

  const parsed = jobSchema.safeParse(input);
  if (!parsed.success) return invalidResult(parsed.error);
  const v = parsed.data;

  try {
    if (await slugTaken('jobs', v.slug)) {
      return {
        success: false,
        error: 'Please fix the highlighted fields.',
        fieldErrors: { slug: 'Another job already uses this slug.' },
      };
    }
    const now = new Date().toISOString();
    const docRef = await db.collection('jobs').add({
      title: v.title,
      slug: v.slug,
      department: v.department,
      type: v.type,
      compensation: v.compensation,
      location: v.location,
      jobDescription: v.jobDescription,
      createdAt: now,
      updatedAt: now,
    });
    revalidateContent('jobs');
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating job:', error);
    return { success: false, error: 'Could not save the job. Please try again.' };
  }
};

export default createJob;
