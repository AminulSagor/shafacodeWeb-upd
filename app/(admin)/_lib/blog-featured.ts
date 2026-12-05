import { db } from '@/db/firebase-admin';

/** Only one post is featured on /blogs: un-feature the others in the same batch. */
export async function clearOtherFeatured(batch: FirebaseFirestore.WriteBatch, keepId: string) {
  const featured = await db.collection('blogs').where('isFeatured', '==', true).get();
  for (const doc of featured.docs) {
    if (doc.id !== keepId) batch.update(doc.ref, { isFeatured: false });
  }
}
