import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ExternalLink, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import StatusBadge from '@/components/admin/shared/status-badge';
import { formatDate } from '@/components/admin/shared/form-utils';
import { departmentLabel } from '@/components/admin/jobs/schema';
import { deleteJob } from '@/actions/jobs/delete-job';
import { getJob } from '@/app/(admin)/_lib/queries';

export const metadata: Metadata = { title: 'Job details' };

export default async function JobDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: id } = await params;
  const job = await getJob(id);
  if (!job) notFound();

  const facts = [
    ['Department', departmentLabel(job.department)],
    ['Type', job.type],
    ['Location', job.location],
    ['Slug', job.slug],
    ['Posted', formatDate(job.createdAt) || 'Unknown'],
    ['Updated', formatDate(job.updatedAt) || 'Unknown'],
  ];

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeader title={job.title || 'Untitled job'} back={{ href: '/admin/jobs', label: 'All jobs' }}>
        {job.slug && (
          <Button asChild variant="outline">
            <Link href={`/careers/${job.slug}`} target="_blank" rel="noopener">
              <ExternalLink aria-hidden />
              View on site
            </Link>
          </Button>
        )}
        <Button asChild>
          <Link href={`/admin/jobs/${job.id}/edit`}>
            <Pencil aria-hidden />
            Edit
          </Link>
        </Button>
        <ConfirmDelete
          noun="job"
          name={job.title}
          onConfirm={deleteJob.bind(null, job.id)}
          redirectTo="/admin/jobs"
          withLabel
          extraWarning="Applications for it are kept."
        />
      </PageHeader>

      <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <dl className="grid gap-6 sm:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                {label}
              </dt>
              <dd className="mt-1 break-all text-slate-900">
                {label === 'Type' && value ? <StatusBadge tone="blue">{value}</StatusBadge> : value || 'Not set'}
              </dd>
            </div>
          ))}
        </dl>
        <section className="border-t border-slate-100 pt-6">
          <h2 className="text-sm font-semibold text-slate-900">Job description</h2>
          <div className="prose prose-slate prose-sm mt-3 max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{job.jobDescription}</ReactMarkdown>
          </div>
        </section>
      </div>
    </div>
  );
}
