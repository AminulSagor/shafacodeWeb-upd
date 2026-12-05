'use server';

import { after } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateAdmin } from '@/app/(admin)/_lib/revalidate';
import { isValidDocId, type ActionResult } from '@/components/admin/shared/form-utils';

const BUCKET = 'shafacode';
const PUBLIC_PREFIX = `/storage/v1/object/public/${BUCKET}/`;
const STORAGE_TIMEOUT_MS = 8000;

/**
 * The file's path in the bucket of the storage project the site uses now, or
 * null. A URL on any other host is left alone, so a file of the same name in
 * the current project is never removed by mistake.
 */
const storagePathOf = (url: string) => {
  try {
    const current = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!url || !current) return null;
    const file = new URL(url);
    if (file.host !== new URL(current).host || !file.pathname.startsWith(PUBLIC_PREFIX)) {
      return null;
    }
    return decodeURIComponent(file.pathname.slice(PUBLIC_PREFIX.length)) || null;
  } catch {
    return null;
  }
};

/** Best effort: the library entry is already gone, so a failure only leaves the file behind. */
const removeStoredFile = async (path: string) => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('timed out')), STORAGE_TIMEOUT_MS);
    });
    const { error } = await Promise.race([supabase.storage.from(BUCKET).remove([path]), timeout]);
    if (error) throw error;
  } catch (error) {
    console.warn(`[delete-media] Could not remove ${path} from storage:`, error);
  } finally {
    clearTimeout(timer);
  }
};

/** Removes the image from the media library, then tries to delete its file. */
export async function deleteMedia(id: string): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };
  if (!isValidDocId(id)) return { success: false, error: 'Image not found.' };

  let url = '';
  try {
    const ref = db.collection('media').doc(id);
    const snap = await ref.get();
    if (snap.exists) {
      const data = snap.data();
      url = typeof data?.url === 'string' ? data.url : '';
      await ref.delete();
    }
    revalidateAdmin();
  } catch (error) {
    console.error('Error deleting media:', error);
    return { success: false, error: 'Could not delete the image. Please try again.' };
  }

  const path = storagePathOf(url);
  if (path) after(() => removeStoredFile(path));
  return { success: true };
}
