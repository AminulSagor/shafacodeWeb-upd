import { db } from '@/db/firebase-admin';

/** True when another document in `collection` already uses `slug`. */
export const slugTaken = async (
  collection: 'blogs' | 'jobs',
  slug: string,
  exceptId?: string,
) => {
  const snap = await db.collection(collection).where('slug', '==', slug).limit(2).get();
  return snap.docs.some((doc) => doc.id !== exceptId);
};
