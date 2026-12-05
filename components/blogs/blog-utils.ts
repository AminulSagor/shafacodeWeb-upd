import type { BlogPost } from "@/actions/blogs/get-blog-post";

/** Card-sized subset of a post (no markdown body) for client components. */
export type BlogSummary = Omit<BlogPost, "content"> & { readMinutes: number };

const FALLBACK_COVERS = 10;

/** A stable local cover (public/blog/blog-N.jpg) for a post without a working image. */
export const fallbackCover = (key: string) => {
  let hash = 0;
  for (let i = 0; i < key.length; i++)
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  return `/blog/blog-${(hash % FALLBACK_COVERS) + 1}.jpg`;
};

export const readMinutes = (markdown: string) =>
  Math.max(1, Math.round(markdown.trim().split(/\s+/).length / 200));

export const formatDate = (
  value: string,
  month: "short" | "long" = "short",
) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month,
    year: "numeric",
  });
};

export const categoryLabel = (category: string) =>
  category
    .replace(/[-_]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((w) =>
      w.length <= 3 && w === w.toUpperCase()
        ? w
        : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(" ");

export const toSummary = ({ content, ...post }: BlogPost): BlogSummary => ({
  ...post,
  readMinutes: readMinutes(content),
});
