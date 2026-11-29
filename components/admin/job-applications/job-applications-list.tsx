'use client';

import Link from 'next/link';
import { Eye, FileText } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import StatusBadge from '@/components/admin/shared/status-badge';
import { formatDate } from '@/components/admin/shared/form-utils';
import { deleteApplication } from '@/actions/job-applications/update-application';
import type { ApplicationSummary } from '@/actions/job-applications/get-applications';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || '?';

type Props = {
  applications: ApplicationSummary[];
  jobTitles: Record<string, string>;
  footer?: React.ReactNode;
};

export default function JobApplicationsList({ applications, jobTitles, footer }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead className="pl-5">Applicant</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead className="pr-5 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((app) => {
            const role =
              app.jobTitle || jobTitles[app.slug] || app.subject.replace(/^Application for /, '');
            return (
              <TableRow key={app.id} className={app.isViewed ? undefined : 'bg-amber-50/40'}>
                <TableCell className="pl-5">
                  <Link
                    href={`/admin/job-applications/${app.id}`}
                    className="flex items-center gap-3 hover:underline"
                  >
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-medium text-slate-600"
                      aria-hidden
                    >
                      {initials(app.name)}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={
                          app.isViewed ? 'block text-slate-900' : 'block font-semibold text-slate-900'
                        }
                      >
                        {app.name || 'Unnamed applicant'}
                      </span>
                      <span className="block text-xs text-slate-500">{app.email}</span>
                    </span>
                  </Link>
                </TableCell>
                <TableCell className="max-w-60 whitespace-normal text-slate-700">
                  {role || 'Unknown role'}
                </TableCell>
                <TableCell className="text-slate-600">
                  {formatDate(app.createdAt) || 'No date'}
                </TableCell>
                <TableCell>
                  {app.isViewed ? (
                    <StatusBadge tone="green">Viewed</StatusBadge>
                  ) : (
                    <StatusBadge tone="amber">Unread</StatusBadge>
                  )}
                </TableCell>
                <TableCell>
                  {app.resumeUrl ? (
                    <a
                      href={app.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-40 items-center gap-1.5 text-sm text-sky-700 hover:underline"
                    >
                      <FileText className="size-4 shrink-0" aria-hidden />
                      <span className="truncate">{app.resumeName || 'Resume'}</span>
                    </a>
                  ) : (
                    <span className="text-slate-400">None</span>
                  )}
                </TableCell>
                <TableCell className="pr-5">
                  <div className="flex justify-end gap-1">
                    <Button asChild variant="ghost" size="icon-sm" title="View">
                      <Link
                        href={`/admin/job-applications/${app.id}`}
                        aria-label={`View application from ${app.name}`}
                      >
                        <Eye aria-hidden />
                      </Link>
                    </Button>
                    <ConfirmDelete
                      noun="application"
                      name={app.name}
                      onConfirm={() => deleteApplication(app.id)}
                    />
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      {footer}
    </div>
  );
}
