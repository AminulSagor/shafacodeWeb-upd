'use server';

import * as z from 'zod';
import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateAdmin } from '@/app/(admin)/_lib/revalidate';
import { isAllowedImageUrl, type ActionResult } from '@/components/admin/shared/form-utils';

const mediaSchema = z.object({
  url: z.string().trim().min(1).max(1000).refine(isAllowedImageUrl),
});

const createMedia = async (input: { url: string }): Promise<ActionResult<{ id: string }>> => {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  const parsed = mediaSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: 'Only files uploaded to the media storage can be saved.' };
  }
  try {
    const now = new Date().toISOString();
    const docRef = await db.collection('media').add({
      url: parsed.data.url,
      createdAt: now,
      updatedAt: now,
    });
    revalidateAdmin();
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error saving media:', error);
    return { success: false, error: 'The image was uploaded but could not be saved to the library.' };
  }
};

export default createMedia;
