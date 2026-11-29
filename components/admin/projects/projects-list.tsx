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
import { deleteProject } from '@/actions/projects/delete-project';
import type { AdminProject } from '@/app/(admin)/_lib/queries';
import { projectStatusLabel } from './schema';

export default function ProjectsList({ projects }: { projects: AdminProject[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead className="pl-5">Project title</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="pr-5 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.id}>
              <TableCell className="max-w-80 pl-5 font-medium whitespace-normal text-slate-900">
                <Link href={`/admin/projects/${project.id}`} className="hover:underline">
                  {project.title || 'Untitled project'}
                </Link>
              </TableCell>
              <TableCell className="text-slate-600">{project.client}</TableCell>
              <TableCell>
                <StatusBadge tone={project.status === 'delivered' ? 'green' : 'blue'}>
                  {projectStatusLabel[project.status]}
                </StatusBadge>
              </TableCell>
              <TableCell className="text-slate-600">
                {formatDate(project.updatedAt || project.createdAt) || 'No date'}
              </TableCell>
              <TableCell className="pr-5">
                <div className="flex justify-end gap-1">
                  <Button asChild variant="ghost" size="icon-sm" title="View">
                    <Link
                      href={`/admin/projects/${project.id}`}
                      aria-label={`View ${project.title}`}
                    >
                      <Eye aria-hidden />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" size="icon-sm" title="Edit">
                    <Link
                      href={`/admin/projects/${project.id}/edit`}
                      aria-label={`Edit ${project.title}`}
                    >
                      <Pencil aria-hidden />
                    </Link>
                  </Button>
                  <ConfirmDelete
                    noun="project"
                    name={project.title}
                    onConfirm={() => deleteProject(project.id)}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
