import { db } from "@/db/firebase-admin";
import { toPublicProject, type PublicProject } from "./get-project-fields";

/** Published projects for the public portfolio, newest first (drafts hidden). */
export const getPublicProjects = async (): Promise<PublicProject[]> => {
  try {
    const snapshot = await db.collection("projects").get();
    return snapshot.docs
      .filter((doc) => doc.data().status !== "draft" && doc.data().title)
      .map((doc) => toPublicProject(doc.id, doc.data()))
      .sort((a, b) =>
        (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt),
      );
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
};

/** One published project by its Firestore id, or null. */
export const getPublicProjectById = async (
  id: string,
): Promise<PublicProject | null> => {
  try {
    const snap = await db.collection("projects").doc(id).get();
    const data = snap.data();
    if (!snap.exists || !data?.title || data.status === "draft") return null;
    return toPublicProject(snap.id, data);
  } catch (error) {
    console.error("Error fetching project:", error);
    return null;
  }
};
