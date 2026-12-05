import {
  displayClient,
  inferCategory,
  normalizeCategory,
  parseTechStack,
} from "@/lib/project-meta";

/**
 * Firestore dates may be Timestamps (admin edit), Dates or ISO strings (older
 * docs). Calling `.toDate()` on a string threw and emptied the whole list.
 */
export const toIsoDate = (value: unknown): string => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (value instanceof Date) return value.toISOString();
  const ts = value as { toDate?: () => Date };
  return typeof ts.toDate === "function" ? ts.toDate().toISOString() : "";
};

/** Shape used by the public portfolio pages. */
export type PublicProject = {
  id: string;
  title: string;
  summary: string;
  description: string;
  client: string;
  /** Saved in the admin, or read from the title when the doc has none. */
  category: string;
  /** Technologies used; empty when the admin has not listed any. */
  techStack: string[];
  /** Email or URL. Older docs stored it as `contact`. */
  contact: string;
  /** Optional cover URL; the admin does not write one yet. */
  coverImage: string;
  status: "delivered" | "in-progress";
  /** Empty when the doc has no date. */
  createdAt: string;
  updatedAt: string;
};

export const toPublicProject = (
  id: string,
  data: FirebaseFirestore.DocumentData | undefined,
): PublicProject => {
  const createdAt = toIsoDate(data?.createdAt);
  // Older or hand-edited docs may hold a non-string here.
  const text = (value: unknown) => (typeof value === "string" ? value : "");
  const title = text(data?.title);
  const summary = text(data?.summary);
  return {
    id,
    title,
    summary,
    description: data?.description || "",
    client: displayClient(text(data?.client)),
    category: normalizeCategory(data?.category) || inferCategory(title, summary),
    techStack: parseTechStack(data?.techStack),
    contact: data?.contactEmail || data?.contact || "",
    coverImage: data?.coverImage || "",
    status: data?.status === "delivered" ? "delivered" : "in-progress",
    createdAt,
    updatedAt: toIsoDate(data?.updatedAt) || createdAt,
  };
};
