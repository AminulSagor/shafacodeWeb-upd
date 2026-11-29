"use server";
import { db } from "@/db/firebase-admin";
import { toBlogPost, type BlogPost } from "./get-blog-post";

/** All blog posts, newest first. Returns [] when Firestore is unreachable. */
export const getBlogs = async (): Promise<BlogPost[]> => {
  try {
    const snapshot = await db.collection("blogs").get();
    const blogs = snapshot.docs.map((doc) => toBlogPost(doc.id, doc.data()));
    return blogs.sort((a, b) =>
      (b.createdAt || b.updatedAt).localeCompare(a.createdAt || a.updatedAt),
    );
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
};
