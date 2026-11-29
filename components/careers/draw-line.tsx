'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Vertical line that draws in (scaleY 0 to 1) when it scrolls into view.
 * Visible by default before hydration and with reduced motion.
 */
const DrawLine = ({
  className = '',
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<'idle' | 'armed' | 'drawn'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) return; // already on screen
    setState('armed');
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setState('drawn');
        io.disconnect();
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden
      className={`origin-top transition-transform duration-1000 ease-out ${
        state === 'armed' ? 'scale-y-0' : 'scale-y-100'
      } ${className}`}
    >
      {children}
    </span>
  );
};

export default DrawLine;
