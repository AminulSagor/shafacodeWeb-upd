"use server";
import { db } from "@/db/firebase-admin";
import { toBlogPost } from "./get-blog-post";

export const getBlogBySlug = async (slug: string) => {
  try {
    const querySnap = await db
      .collection("blogs")
      .where("slug", "==", slug)
      .limit(1)
      .get();

    if (querySnap.empty) return null;

    const doc = querySnap.docs[0];
    return toBlogPost(doc.id, doc.data());
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
};
