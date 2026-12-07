'use client';

import { useEffect, useRef, useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';

import { cn } from '@/lib/utils';

const devices = [
  // Width is the smaller of a share of the stage and what its height allows,
  // so each frame keeps its shape at any card size (cqw/cqh: the stage).
  { id: 'desktop', label: 'Desktop', icon: Monitor, frame: 'w-[min(100cqw,160cqh)] aspect-16/10' },
  { id: 'tablet', label: 'Tablet', icon: Tablet, frame: 'w-[min(60cqw,75cqh)] aspect-3/4' },
  { id: 'phone', label: 'Phone', icon: Smartphone, frame: 'w-[min(34cqw,47.4cqh)] aspect-9/19' },
] as const;

const bars = [40, 68, 52, 84, 60, 92, 74];

/**
 * One small dashboard that reflows (container queries) as its frame moves
 * between desktop, tablet and phone. Cycles on its own while on screen and
 * not hovered, until someone picks or focuses a device. Ported from the new
 * design's bento. The reflow points are sized for this miniature (the frame
 * is 5rem to 19rem wide), not for real screens.
 */
export function AdaptivePreview() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    const id = window.setInterval(
      () => visible && !hovered.current && setI((x) => (x + 1) % devices.length),
      2800
    );
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [auto]);

  const d = devices[i];
  return (
    <div
      ref={ref}
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
      className="@container flex flex-col gap-4"
    >
      <div
        role="group"
        aria-label="Preview on"
        onFocus={() => setAuto(false)}
        className="flex gap-1 self-start rounded-full border border-white/10 bg-black/20 p-1"
      >
        {devices.map((dev, n) => (
          <button
            key={dev.id}
            type="button"
            aria-pressed={i === n}
            onClick={() => {
              setAuto(false);
              setI(n);
            }}
            className={cn(
              'flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60',
              i === n ? 'bg-brand text-brand-ink' : 'text-body hover:text-white'
            )}
          >
            <dev.icon className="size-3.5" aria-hidden />
            <span className="sr-only @min-[16rem]:not-sr-only">{dev.label}</span>
          </button>
        ))}
      </div>
      <div
        aria-hidden
        className="grid h-56 place-items-center rounded-xl border border-white/5 bg-black/30 p-4 [container-type:size]"
      >
        <div
          className={cn(
            '@container overflow-hidden rounded-lg border border-white/15 bg-surface transition-all duration-700 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none',
            d.frame
          )}
        >
          <div className="flex h-full">
            <div className="hidden w-1/5 shrink-0 flex-col gap-1.5 border-r border-white/10 p-2 @min-[12.5rem]:flex">
              <span className="mb-1 h-2 w-3/4 rounded-full bg-brand" />
              {[0, 1, 2, 3].map((k) => (
                <span key={k} className={cn('h-1.5 rounded-full', k === 0 ? 'bg-body/60' : 'bg-white/10')} />
              ))}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-2 p-2 @min-[10rem]:p-3">
              <div className="flex items-center justify-between">
                <span className="h-2 w-1/3 rounded-full bg-body/60" />
                <span className="size-3 rounded-full bg-white/10" />
              </div>
              <div className="grid grid-cols-1 gap-1.5 @min-[7.5rem]:grid-cols-2 @min-[12.5rem]:grid-cols-3">
                {['bg-brand', 'bg-white/10', 'bg-white/10'].map((c, k) => (
                  <div
                    key={k}
                    className={cn(
                      'rounded-sm border border-white/10 p-1.5',
                      k > 0 && '@max-[7.5rem]:hidden',
                      k > 1 && '@max-[12.5rem]:hidden'
                    )}
                  >
                    <span className={cn('block h-1.5 w-1/2 rounded-full', c)} />
                    <span className="mt-1 block h-1 w-3/4 rounded-full bg-white/10" />
                  </div>
                ))}
              </div>
              <div className="flex flex-1 items-end gap-1 rounded-sm border border-white/10 p-1.5">
                {bars.map((h, k) => (
                  <span
                    key={k}
                    className="flex-1 origin-bottom rounded-t-xs bg-brand motion-safe:animate-bar"
                    style={{ height: `${h}%`, animationDelay: `${k * 120}ms`, opacity: 0.45 + k * 0.08 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
