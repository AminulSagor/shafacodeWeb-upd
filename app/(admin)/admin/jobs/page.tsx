import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, Inbox, Plus, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import StatCard from '@/components/admin/shared/stat-card';
import EmptyState from '@/components/admin/shared/empty-state';
import JobList from '@/components/admin/jobs/job-list';
import { listJobs } from '@/app/(admin)/_lib/queries';
import { getJobApplications } from '@/actions/job-applications/get-applications';

export const metadata: Metadata = { title: 'Job listings' };

export default async function JobsPage() {
  const [jobs, applications] = await Promise.all([listJobs(), getJobApplications()]);
  const counts: Record<string, number> = {};
  for (const app of applications) counts[app.slug] = (counts[app.slug] ?? 0) + 1;
  const unread = applications.filter((a) => !a.isViewed).length;

  return (
    <div className="space-y-6">
      <PageHeader title="Job listings" description="Open roles shown on the careers page.">
        <Button asChild>
          <Link href="/admin/jobs/create">
            <Plus aria-hidden />
            Post new job
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Open roles" value={jobs.length} icon={Briefcase} />
        <StatCard
          label="Total applications"
          value={applications.length}
          icon={Users}
          tone="blue"
        />
        <StatCard
          label="Unread applications"
          value={unread}
          icon={Inbox}
          tone={unread ? 'amber' : 'slate'}
        />
      </div>

      {jobs.length ? (
        <JobList jobs={jobs} applicationCounts={counts} />
      ) : (
        <EmptyState
          icon={Briefcase}
          title="No open roles"
          description="The careers page shows an empty state until you post a job."
          action={{ href: '/admin/jobs/create', label: 'Post your first job' }}
        />
      )}
    </div>
  );
}
