'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateContent } from '@/app/(admin)/_lib/revalidate';
import { slugTaken } from '@/app/(admin)/_lib/slug';
import { jobSchema } from '@/components/admin/jobs/schema';
import {
  invalidResult,
  isValidDocId,
  type ActionResult,
} from '@/components/admin/shared/form-utils';

export async function updateJob(id: string, input: unknown): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) return { success: false, error: 'Job not found.' };

  const parsed = jobSchema.safeParse(input);
  if (!parsed.success) return invalidResult(parsed.error);
  const v = parsed.data;

  try {
    const ref = db.collection('jobs').doc(id);
    const snap = await ref.get();
    if (!snap.exists) return { success: false, error: 'This job was deleted.' };
    if (await slugTaken('jobs', v.slug, id)) {
      return {
        success: false,
        error: 'Please fix the highlighted fields.',
        fieldErrors: { slug: 'Another job already uses this slug.' },
      };
    }

    await ref.update({
      title: v.title,
      slug: v.slug,
      department: v.department,
      type: v.type,
      compensation: v.compensation,
      location: v.location,
      jobDescription: v.jobDescription,
      updatedAt: new Date().toISOString(),
    });

    // Applications are linked by slug: move them along so the filter keeps working.
    const oldSlug = snap.data()?.slug;
    if (typeof oldSlug === 'string' && oldSlug && oldSlug !== v.slug) {
      const apps = await db.collection('apply-jobs').where('slug', '==', oldSlug).get();
      for (let i = 0; i < apps.docs.length; i += 450) {
        const batch = db.batch();
        for (const doc of apps.docs.slice(i, i + 450)) batch.update(doc.ref, { slug: v.slug });
        await batch.commit();
      }
    }

    revalidateContent('jobs');
    return { success: true };
  } catch (error) {
    console.error('Error updating job:', error);
    return { success: false, error: 'Could not save the job. Please try again.' };
  }
}
