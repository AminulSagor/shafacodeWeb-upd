import { db } from "@/db/firebase-admin";
import { unstable_noStore as noStore } from "next/cache";
import { visibleCompensation } from "@/lib/job-meta";

export interface Job {
  id: string;
  title: string;
  slug: string;
  department: string;
  type: string;
  /** "Paid", "Paid stipend", "Unpaid", or empty when not stated. */
  compensation: string;
  location: string;
  jobDescription: string;
}

export const getJobs = async () => {
  noStore();
  try {
    const snapshot = await db.collection("jobs").get();
    const jobsFromFirestore: Job[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        title: data.title || "",
        slug: data.slug || "",
        department: data.department || "",
        type: data.type || "",
        compensation: visibleCompensation(data.compensation),
        location: data.location || "",
        jobDescription: data.jobDescription || "",
      };
    });
    return jobsFromFirestore;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
};
