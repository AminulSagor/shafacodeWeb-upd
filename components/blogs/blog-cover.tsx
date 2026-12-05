"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { fallbackCover } from "./blog-utils";

type Props = {
  src?: string;
  /** Seed for the local fallback image, usually the post id. */
  fallbackKey: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Blog cover with a graceful fallback: stored images live on Supabase, which
 * may be gone, so a failed or missing cover swaps to a local placeholder.
 * Covers are decorative next to the post title, so alt is empty.
 */
const BlogCover = ({ src, fallbackKey, sizes, priority, className }: Props) => {
  const [failed, setFailed] = useState(false);
  const local = fallbackCover(fallbackKey);
  const url = !src || failed ? local : src;

  return (
    <Image
      key={url}
      src={url}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
};

export default BlogCover;
