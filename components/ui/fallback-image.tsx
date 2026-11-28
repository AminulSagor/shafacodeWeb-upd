'use client';

import * as React from 'react';
import Image, { type ImageProps } from 'next/image';

/**
 * next/image that swaps to a local `fallback` when the source fails to load
 * (for example a stored upload that no longer exists). Also catches a failure
 * that happened before hydration, when React was not listening yet.
 */
export function FallbackImage({ fallback, src, alt, onError, ...props }: ImageProps & { fallback?: string }) {
  const [failed, setFailed] = React.useState<ImageProps['src'] | null>(null);
  const useFallback = !!fallback && failed === src;
  // An image that already failed before hydration fired its error event while
  // React was not listening: load it again so the error reaches onError. A
  // lazy image that has not started loading has no currentSrc and is left alone.
  const ref = React.useCallback(
    (img: HTMLImageElement | null) => {
      if (img && fallback && img.complete && img.naturalWidth === 0 && img.currentSrc) img.src = img.getAttribute('src') ?? img.src;
    },
    [fallback]
  );
  return (
    <Image
      {...props}
      // The stand-in is a different picture, so the original description no longer fits.
      alt={useFallback ? '' : alt}
      ref={useFallback ? undefined : ref}
      src={useFallback ? fallback : src}
      onError={(e) => {
        onError?.(e);
        if (fallback && failed !== src) setFailed(src);
      }}
    />
  );
}
