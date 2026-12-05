"use client";

import { useState } from "react";

/**
 * Inline images inside a post body. Hosts are arbitrary (and Supabase may be
 * gone), so this uses a plain img and hides itself when the file is missing.
 */
const MarkdownImage = ({ src, alt }: { src: string; alt: string }) => {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="my-2 w-full rounded-lg border border-white/10"
    />
  );
};

export default MarkdownImage;
