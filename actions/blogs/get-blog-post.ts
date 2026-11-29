/** Firestore dates may be ISO strings (admin create) or Timestamps (older docs). */
const toIso = (value: unknown): string => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (value instanceof Date) return value.toISOString();
  const ts = value as { toDate?: () => Date };
  return typeof ts.toDate === "function" ? ts.toDate().toISOString() : "";
};

export type BlogPost = {
  id: string;
  category: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  authorName: string;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
};

export const toBlogPost = (
  id: string,
  data: FirebaseFirestore.DocumentData | undefined,
): BlogPost => {
  const createdAt = toIso(data?.createdAt);
  return {
    id,
    category: data?.category || "",
    title: data?.title || "",
    slug: data?.slug || "",
    excerpt: data?.excerpt || "",
    content: data?.content || "",
    coverImage: data?.coverImage || "",
    authorName:
      typeof data?.author === "string" ? data.author : data?.author?.name || "",
    isFeatured: Boolean(data?.isFeatured),
    createdAt,
    updatedAt: toIso(data?.updatedAt) || createdAt,
  };
};
