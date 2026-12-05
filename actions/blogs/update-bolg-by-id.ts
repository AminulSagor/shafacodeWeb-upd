'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateContent } from '@/app/(admin)/_lib/revalidate';
import { slugTaken } from '@/app/(admin)/_lib/slug';
import { clearOtherFeatured } from '@/app/(admin)/_lib/blog-featured';
import { blogSchema } from '@/components/admin/blogs/schema';
import {
  invalidResult,
  isValidDocId,
  type ActionResult,
} from '@/components/admin/shared/form-utils';

export async function updateBlog(id: string, input: unknown): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) return { success: false, error: 'Post not found.' };

  const parsed = blogSchema.safeParse(input);
  if (!parsed.success) return invalidResult(parsed.error);
  const v = parsed.data;

  try {
    const ref = db.collection('blogs').doc(id);
    if (!(await ref.get()).exists) return { success: false, error: 'This post was deleted.' };
    if (await slugTaken('blogs', v.slug, id)) {
      return {
        success: false,
        error: 'Please fix the highlighted fields.',
        fieldErrors: { slug: 'Another post already uses this slug.' },
      };
    }
    const batch = db.batch();
    // createdAt is never taken from the client.
    batch.update(ref, {
      title: v.title,
      slug: v.slug,
      category: v.category,
      excerpt: v.excerpt,
      content: v.content,
      author: v.author,
      isFeatured: v.isFeatured,
      coverImage: v.coverImage,
      updatedAt: new Date().toISOString(),
    });
    if (v.isFeatured) await clearOtherFeatured(batch, id);
    await batch.commit();
    revalidateContent('blogs');
    return { success: true };
  } catch (error) {
    console.error('Error updating blog:', error);
    return { success: false, error: 'Could not save the post. Please try again.' };
  }
}
