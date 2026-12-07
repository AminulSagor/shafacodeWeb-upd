import type { Metadata } from 'next';
import PageHeader from '@/components/admin/shared/page-header';
import VideoStoriesForm from '@/components/admin/video-stories/video-stories-form';
import { getVideoStories } from '@/actions/video-stories/get-video-stories';

export const metadata: Metadata = { title: 'Video stories' };

export default async function VideoStoriesPage() {
  const settings = await getVideoStories();

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeader
        title="Video stories"
        description="The Video Success Stories section on the home page. It stays hidden until you turn it on."
      />
      <VideoStoriesForm initial={settings} />
    </div>
  );
}
