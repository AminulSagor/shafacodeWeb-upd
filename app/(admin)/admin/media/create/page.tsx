import type { Metadata } from 'next';
import PageHeader from '@/components/admin/shared/page-header';
import CreateMediaForm from '@/components/admin/media/create-media-form';

export const metadata: Metadata = { title: 'Upload media' };

export default function MediaCreatePage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeader title="Upload image" back={{ href: '/admin/media', label: 'Media library' }} />
      <CreateMediaForm />
    </div>
  );
}
