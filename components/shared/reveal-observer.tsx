'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Reveals every element marked with `data-reveal` as it scrolls into view
 * (see the reveal rules in globals.css). Mounted once in the layout; it also
 * picks up elements added later (client navigation, loaded lists).
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute('data-revealed', '');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    const scan = (node: ParentNode) =>
      node
        .querySelectorAll('[data-reveal]:not([data-revealed])')
        .forEach((el) => io.observe(el));

    // Whatever is already on screen when the observer starts stays visible
    // (no hide-then-show flash); everything below reveals as it scrolls in.
    if (!root.classList.contains('reveal-ready')) {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.setAttribute('data-revealed', '');
      });
    }
    scan(document);
    root.classList.add('reveal-ready');

    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches('[data-reveal]:not([data-revealed])')) io.observe(n);
          scan(n);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
