'use server';

import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateContent } from '@/app/(admin)/_lib/revalidate';
import { slugTaken } from '@/app/(admin)/_lib/slug';
import { blogSchema } from '@/components/admin/blogs/schema';
import { invalidResult, type ActionResult } from '@/components/admin/shared/form-utils';
import { clearOtherFeatured } from '@/app/(admin)/_lib/blog-featured';

const createBlog = async (input: unknown): Promise<ActionResult<{ id: string }>> => {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };

  const parsed = blogSchema.safeParse(input);
  if (!parsed.success) return invalidResult(parsed.error);
  const v = parsed.data;

  try {
    if (await slugTaken('blogs', v.slug)) {
      return {
        success: false,
        error: 'Please fix the highlighted fields.',
        fieldErrors: { slug: 'Another post already uses this slug.' },
      };
    }
    const now = new Date().toISOString();
    const ref = db.collection('blogs').doc();
    const batch = db.batch();
    batch.set(ref, {
      title: v.title,
      slug: v.slug,
      category: v.category,
      excerpt: v.excerpt,
      content: v.content,
      author: v.author,
      isFeatured: v.isFeatured,
      coverImage: v.coverImage,
      createdAt: now,
      updatedAt: now,
    });
    if (v.isFeatured) await clearOtherFeatured(batch, ref.id);
    await batch.commit();
    revalidateContent('blogs');
    return { success: true, id: ref.id };
  } catch (error) {
    console.error('Error creating blog:', error);
    return { success: false, error: 'Could not save the post. Please try again.' };
  }
};

export default createBlog;
