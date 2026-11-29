"use client";

import { useEffect, useRef } from "react";

/**
 * Counts a stat up from 0 when it scrolls into view. Non-numeric parts
 * ("3+", "99%") are kept; reduced motion (or no JS) shows the final value.
 * Writes the text directly to avoid re-rendering on every frame.
 */
const CountUp = ({
  value,
  duration = 1400,
}: {
  value: string;
  duration?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d+)(.*)$/);
    if (!el || !match || Number(match[2]) === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const [, prefix, digits, suffix] = match;
    const target = Number(digits);
    const render = (n: number) => {
      el.textContent = `${prefix}${n}${suffix}`;
    };

    let raf = 0;
    render(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          render(Math.round((1 - Math.pow(1 - t, 3)) * target));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      render(target);
    };
  }, [value, duration]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden>
        {value}
      </span>
    </>
  );
};

export default CountUp;
