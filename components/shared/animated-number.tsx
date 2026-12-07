'use client';

import { useEffect, useRef, useState } from 'react';

/** A number that eases to its new value (formatted by `format`). Instant under reduced motion. */
export function AnimatedNumber({
  value,
  format = String,
  duration = 500,
}: {
  value: number;
  format?: (n: number) => string;
  duration?: number;
}) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (from.current === value) return;
    const d = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration;
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      // A frame's timestamp can be a little earlier than start: clamp at 0.
      const p = d ? Math.min(1, Math.max(0, (t - start) / d)) : 1;
      const v = a + (value - a) * (1 - Math.pow(1 - p, 3));
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return <>{format(shown)}</>;
}
