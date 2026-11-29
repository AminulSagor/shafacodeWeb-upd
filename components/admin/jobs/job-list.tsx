'use client';

import Link from 'next/link';
import { Eye, Pencil } from 'lucide-react';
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
import { deleteJob } from '@/actions/jobs/delete-job';
import type { AdminJob } from '@/app/(admin)/_lib/queries';
import { departmentLabel } from './schema';

type Props = { jobs: AdminJob[]; applicationCounts: Record<string, number> };

export default function JobList({ jobs, applicationCounts }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead className="pl-5">Job title</TableHead>
            <TableHead>Department</TableHead>
            <TableHead className="text-center">Applications</TableHead>
            <TableHead>Date posted</TableHead>
            <TableHead className="pr-5 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => {
            const count = applicationCounts[job.slug] ?? 0;
            return (
              <TableRow key={job.id}>
                <TableCell className="max-w-80 pl-5 whitespace-normal">
                  <Link
                    href={`/admin/jobs/${job.id}`}
                    className="font-medium text-slate-900 hover:underline"
                  >
                    {job.title || 'Untitled job'}
                  </Link>
                  <p className="text-xs text-slate-500">
                    {[job.type, job.location].filter(Boolean).join(' · ')}
                  </p>
                </TableCell>
                <TableCell>
                  <StatusBadge>{departmentLabel(job.department) || 'None'}</StatusBadge>
                </TableCell>
                <TableCell className="text-center font-medium tabular-nums">
                  {count > 0 ? (
                    <Link
                      href={`/admin/job-applications?filter_by=${encodeURIComponent(job.slug)}`}
                      className="text-sky-700 hover:underline"
                    >
                      {count}
                    </Link>
                  ) : (
                    <span className="text-slate-400">0</span>
                  )}
                </TableCell>
                <TableCell className="text-slate-600">
                  {formatDate(job.createdAt) || 'No date'}
                </TableCell>
                <TableCell className="pr-5">
                  <div className="flex justify-end gap-1">
                    <Button asChild variant="ghost" size="icon-sm" title="View">
                      <Link href={`/admin/jobs/${job.id}`} aria-label={`View ${job.title}`}>
                        <Eye aria-hidden />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="icon-sm" title="Edit">
                      <Link href={`/admin/jobs/${job.id}/edit`} aria-label={`Edit ${job.title}`}>
                        <Pencil aria-hidden />
                      </Link>
                    </Button>
                    <ConfirmDelete
                      noun="job"
                      name={job.title}
                      onConfirm={() => deleteJob(job.id)}
                      extraWarning={
                        count ? `Its ${count} application(s) stay in Job Applications.` : undefined
                      }
                    />
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
