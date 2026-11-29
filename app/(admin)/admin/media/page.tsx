import type { Metadata } from 'next';
import Link from 'next/link';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import MediaList from '@/components/admin/media/media-list';
import { getAllMedia } from '@/actions/media/get-all-media';

export const metadata: Metadata = { title: 'Media library' };

export default async function MediaPage() {
  const media = await getAllMedia();
  return (
    <div className="space-y-6">
      <PageHeader
        title="Media library"
        description={`${media.length} uploaded image${media.length === 1 ? '' : 's'}. Copy a URL to use it anywhere.`}
      >
        <Button asChild>
          <Link href="/admin/media/create">
            <Upload aria-hidden />
            Upload image
          </Link>
        </Button>
      </PageHeader>
      <MediaList media={media} />
    </div>
  );
}
