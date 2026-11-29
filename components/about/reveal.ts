import type { CSSProperties } from 'react';

/** Inline style for a staggered `data-reveal` entrance. */
export const revealDelay = (ms: number) =>
  ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;
