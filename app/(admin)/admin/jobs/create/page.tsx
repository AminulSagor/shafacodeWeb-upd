import type { Metadata } from 'next';
import PageHeader from '@/components/admin/shared/page-header';
import JobForm from '@/components/admin/jobs/job-form';

export const metadata: Metadata = { title: 'Post job' };

export default function CreateJobPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PageHeader title="Post new job" back={{ href: '/admin/jobs', label: 'All jobs' }} />
      <JobForm />
    </div>
  );
}
