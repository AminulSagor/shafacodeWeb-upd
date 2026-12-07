'use client';

import { useEffect } from 'react';

/**
 * Feeds the pointer position to the card under it (--mx/--my on the closest
 * [data-spotlight]), so the glow in globals.css follows the cursor. One
 * listener for the whole site; nothing runs on touch or under reduced motion.
 */
export function SpotlightLayer() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const update = () => {
      frame = 0;
      const e = last;
      const spot = (e?.target as Element | null)?.closest<HTMLElement>('[data-spotlight]');
      if (!e || !spot) return;
      const r = spot.getBoundingClientRect();
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spot.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    // At most one update per frame; touch on a touchscreen laptop is ignored.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      last = e;
      frame ||= requestAnimationFrame(update);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
    };
  }, []);
  return null;
}
