import { ImageIcon } from 'lucide-react';
import EmptyState from '@/components/admin/shared/empty-state';
import { formatDate } from '@/components/admin/shared/form-utils';
import type { MediaItem } from '@/actions/media/get-all-media';
import { deleteMedia } from '@/actions/media/delete-media';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import CopyButton from './copy-button';

export default function MediaList({ media }: { media: MediaItem[] }) {
  if (!media.length) {
    return (
      <EmptyState
        icon={ImageIcon}
        title="No media uploaded yet"
        description="Upload images here to get a public URL you can use anywhere."
        action={{ href: '/admin/media/create', label: 'Upload an image' }}
      />
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {media.map((item) => (
        <li
          key={item.id}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
        >
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="block bg-slate-50">
            {/* eslint-disable-next-line @next/next/no-img-element -- storage thumbnails from any project host */}
            <img
              src={item.url}
              alt=""
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
          </a>
          <div className="flex items-center justify-between gap-2 p-3">
            <div className="min-w-0">
              <p className="truncate text-xs text-slate-600" title={item.url}>
                {item.url.split('/').pop()}
              </p>
              <p className="text-xs text-slate-400">{formatDate(item.createdAt) || 'No date'}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <CopyButton text={item.url} />
              <ConfirmDelete
                noun="image"
                name={item.url.split('/').pop() || ''}
                onConfirm={deleteMedia.bind(null, item.id)}
                extraWarning="Any page that uses its URL will stop showing it."
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
