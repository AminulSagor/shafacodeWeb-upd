import type { Metadata } from 'next';
import { Eye, FileText, Inbox, UserPlus } from 'lucide-react';
import PageHeader from '@/components/admin/shared/page-header';
import StatCard from '@/components/admin/shared/stat-card';
import EmptyState from '@/components/admin/shared/empty-state';
import UrlSelect from '@/components/admin/shared/url-select';
import Pager, { parsePage } from '@/components/admin/shared/pager';
import JobApplicationsList from '@/components/admin/job-applications/job-applications-list';
import { getJobApplications } from '@/actions/job-applications/get-applications';
import { listJobs } from '@/app/(admin)/_lib/queries';

export const metadata: Metadata = { title: 'Job applications' };

const PAGE_SIZE = 20;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

export default async function JobApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filterBy = first(params.filter_by);
  const status = first(params.status);

  const [applications, jobs] = await Promise.all([getJobApplications(), listJobs()]);
  const jobTitles = Object.fromEntries(jobs.map((j) => [j.slug, j.title]));
  const unread = applications.filter((a) => !a.isViewed).length;

  // Job filter: current jobs plus slugs that only exist on old applications.
  const slugs = new Set([...jobs.map((j) => j.slug), ...applications.map((a) => a.slug)]);
  const jobOptions = [...slugs]
    .filter(Boolean)
    .map((slug) => ({ value: slug, label: jobTitles[slug] || `${slug} (removed)` }))
    .sort((a, b) => a.label.localeCompare(b.label));

  const filtered = applications.filter(
    (a) =>
      (!filterBy || a.slug === filterBy) &&
      (status === 'unread' ? !a.isViewed : status === 'viewed' ? a.isViewed : true),
  );
  const page = parsePage(params.page, filtered.length, PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hrefFor = (n: number) => {
    const q = new URLSearchParams();
    if (filterBy) q.set('filter_by', filterBy);
    if (status) q.set('status', status);
    if (n > 1) q.set('page', String(n));
    const s = q.toString();
    return s ? `/admin/job-applications?${s}` : '/admin/job-applications';
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Job applications" description="Review and manage recent candidates." />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total applications" value={applications.length} icon={FileText} />
        <StatCard
          label="Unread"
          value={unread}
          icon={UserPlus}
          tone={unread ? 'amber' : 'slate'}
        />
        <StatCard
          label="Viewed"
          value={applications.length - unread}
          icon={Eye}
          tone="green"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <UrlSelect param="filter_by" label="Filter by job" allLabel="All jobs" options={jobOptions} />
        <UrlSelect
          param="status"
          label="Filter by status"
          allLabel="Any status"
          options={[
            { value: 'unread', label: 'Unread' },
            { value: 'viewed', label: 'Viewed' },
          ]}
        />
      </div>

      {visible.length ? (
        <JobApplicationsList
          applications={visible}
          jobTitles={jobTitles}
          footer={
            <Pager
              page={page}
              pageSize={PAGE_SIZE}
              total={filtered.length}
              noun="applications"
              hrefFor={hrefFor}
            />
          }
        />
      ) : (
        <EmptyState
          icon={Inbox}
          title={applications.length ? 'No applications match these filters' : 'No applications yet'}
          description={
            applications.length
              ? 'Try another job or status.'
              : 'Applications sent from the careers page appear here.'
          }
        />
      )}
    </div>
  );
}
