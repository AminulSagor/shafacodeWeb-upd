'use client';

import * as React from 'react';
import Image, { type ImageProps } from 'next/image';

/**
 * next/image that swaps to a local `fallback` when the source fails to load
 * (for example a stored upload that no longer exists). Also catches a failure
 * that happened before hydration, when React was not listening yet.
 */
export function FallbackImage({ fallback, src, alt, ...props }: ImageProps & { fallback?: string }) {
  const [failed, setFailed] = React.useState<ImageProps['src'] | null>(null);
  const useFallback = !!fallback && failed === src;
  const ref = React.useCallback(
    (img: HTMLImageElement | null) => {
      if (img && fallback && img.complete && img.naturalWidth === 0 && img.currentSrc) setFailed(src);
    },
    [fallback, src]
  );
  return (
    <Image
      {...props}
      alt={alt}
      ref={useFallback ? undefined : ref}
      src={useFallback ? fallback : src}
      onError={() => {
        if (fallback && failed !== src) setFailed(src);
      }}
    />
  );
}
