'use client';

import type { ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

/**
 * Video modal: YouTube player (privacy-enhanced domain) that loads only after
 * the click. Radix Dialog gives the focus trap, Escape and focus return.
 * Pass the trigger as children.
 */
export function VideoDialog({
  title,
  youtubeId,
  children,
}: {
  title: string;
  youtubeId: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/80 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in motion-reduce:animate-none" />
        {/* Width also bounded by the height left after the title row, so the
            close button and player controls stay on short screens. */}
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-60 w-[min(70rem,calc(100vw-2rem),calc((100dvh-6rem)*16/9))] -translate-x-1/2 -translate-y-1/2 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95 motion-reduce:animate-none"
        >
          <div className="mb-3 flex items-center justify-between gap-4">
            <Dialog.Title className="text-sm font-medium text-white">{title}</Dialog.Title>
            <Dialog.Close
              aria-label="Close video"
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
            >
              <X className="size-4" aria-hidden />
            </Dialog.Close>
          </div>
          <div className="aspect-video overflow-hidden rounded-2xl border border-white/15 bg-panel">
            <iframe
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0&modestbranding=1`}
              referrerPolicy="strict-origin-when-cross-origin"
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
