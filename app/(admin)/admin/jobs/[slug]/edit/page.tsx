import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/admin/shared/page-header';
import JobForm from '@/components/admin/jobs/job-form';
import { getJob } from '@/app/(admin)/_lib/queries';

export const metadata: Metadata = { title: 'Edit job' };

export default async function EditJobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: id } = await params;
  const job = await getJob(id);
  if (!job) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PageHeader
        title="Edit job"
        description={job.title}
        back={{ href: `/admin/jobs/${job.id}`, label: 'Job details' }}
      />
      <JobForm
        id={job.id}
        initial={{
          title: job.title,
          slug: job.slug,
          department: job.department,
          type: job.type,
          compensation: job.compensation,
          location: job.location,
          jobDescription: job.jobDescription,
        }}
      />
    </div>
  );
}
