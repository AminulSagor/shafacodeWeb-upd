import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, ContactRound, FileText, FolderOpen } from 'lucide-react';
import PageHeader from '@/components/admin/shared/page-header';
import StatCard from '@/components/admin/shared/stat-card';
import StatusBadge from '@/components/admin/shared/status-badge';
import { formatDate } from '@/components/admin/shared/form-utils';
import { statusMeta } from '@/components/admin/inquiries/status';
import { projectTypeLabel } from '@/components/admin/inquiries/labels';
import { listBlogs, listJobs, listProjects } from '@/app/(admin)/_lib/queries';
import { getJobApplications } from '@/actions/job-applications/get-applications';
import { getInquiries } from '@/actions/inquiries/get-inquiries';

export const metadata: Metadata = { title: 'Dashboard' };

function Panel({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        <Link href={href} className="text-sm font-medium text-slate-700 hover:underline">
          View all
        </Link>
      </div>
      {children}
    </section>
  );
}

export default async function DashboardPage() {
  const [projects, blogs, jobs, applications, inquiries] = await Promise.all([
    listProjects(),
    listBlogs(),
    listJobs(),
    getJobApplications(),
    getInquiries(),
  ]);

  const delivered = projects.filter((p) => p.status === 'delivered').length;
  const unread = applications.filter((a) => !a.isViewed).length;
  const newInquiries = inquiries.filter((i) => i.status === 'new').length;
  const jobTitles = Object.fromEntries(jobs.map((j) => [j.slug, j.title]));
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Dhaka',
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard overview" description={today} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total projects"
          value={projects.length}
          hint={`${delivered} delivered, ${projects.length - delivered} in progress`}
          icon={FolderOpen}
          tone="blue"
        />
        <StatCard
          label="Open job roles"
          value={jobs.length}
          hint={`${blogs.length} blog post${blogs.length === 1 ? '' : 's'} published`}
          icon={Briefcase}
        />
        <StatCard
          label="Job applications"
          value={applications.length}
          hint={unread ? `${unread} need review` : 'All reviewed'}
          icon={FileText}
          tone={unread ? 'red' : 'slate'}
        />
        <StatCard
          label="New inquiries"
          value={newInquiries}
          hint={`${inquiries.length} in total`}
          icon={ContactRound}
          tone={newInquiries ? 'green' : 'slate'}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Recent job applications" href="/admin/job-applications">
          {applications.length ? (
            <ul className="divide-y divide-slate-100">
              {applications.slice(0, 5).map((app) => (
                <li key={app.id}>
                  <Link
                    href={`/admin/job-applications/${app.id}`}
                    className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-slate-900">
                        {app.name || 'Unnamed applicant'}
                      </span>
                      <span className="block truncate text-sm text-slate-500">
                        {app.jobTitle || jobTitles[app.slug] || app.subject}
                      </span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      <StatusBadge tone={app.isViewed ? 'green' : 'amber'}>
                        {app.isViewed ? 'Viewed' : 'Unread'}
                      </StatusBadge>
                      <span className="text-xs text-slate-500">{formatDate(app.createdAt)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-8 text-center text-sm text-slate-500">No applications yet.</p>
          )}
        </Panel>

        <Panel title="Recent contact inquiries" href="/admin/inquiries">
          {inquiries.length ? (
            <ul className="divide-y divide-slate-100">
              {inquiries.slice(0, 5).map((inq) => {
                const status = statusMeta(inq.status);
                return (
                  <li key={inq.id}>
                    <Link
                      href={`/admin/inquiries/${inq.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium text-slate-900">
                          {inq.name || 'Unnamed'}
                          {inq.company && (
                            <span className="font-normal text-slate-500"> · {inq.company}</span>
                          )}
                        </span>
                        <span className="block truncate text-sm text-slate-500">
                          {projectTypeLabel(inq.projectType)}
                        </span>
                      </span>
                      <span className="flex shrink-0 flex-col items-end gap-1">
                        <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
                        <span className="text-xs text-slate-500">{formatDate(inq.createdAt)}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-5 py-8 text-center text-sm text-slate-500">No inquiries yet.</p>
          )}
        </Panel>

        <Panel title="Latest blog posts" href="/admin/blogs">
          {blogs.length ? (
            <ul className="divide-y divide-slate-100">
              {blogs.slice(0, 4).map((blog) => (
                <li key={blog.id}>
                  <Link
                    href={`/admin/blogs/${blog.id}/edit`}
                    className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50"
                  >
                    <span className="truncate font-medium text-slate-900">{blog.title}</span>
                    <span className="shrink-0 text-xs text-slate-500">
                      {formatDate(blog.createdAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-8 text-center text-sm text-slate-500">No posts yet.</p>
          )}
        </Panel>

        <Panel title="Portfolio status" href="/admin/projects">
          <div className="space-y-3 px-5 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Delivered projects</span>
              <span className="font-medium text-slate-900 tabular-nums">
                {delivered} / {projects.length}
              </span>
            </div>
            <div
              className="h-2 overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-label="Delivered projects"
              aria-valuemin={0}
              aria-valuemax={projects.length}
              aria-valuenow={delivered}
            >
              <div
                className="h-full rounded-full bg-slate-900"
                style={{ width: `${projects.length ? (delivered / projects.length) * 100 : 0}%` }}
              />
            </div>
            <p className="text-sm text-slate-500">
              {projects.filter((p) => !p.coverImage).length} project(s) have no cover image yet.
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
