import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import StatusBadge from '@/components/admin/shared/status-badge';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import ContactLink from '@/components/admin/shared/contact-link';
import { formatDate } from '@/components/admin/shared/form-utils';
import { projectStatusLabel } from '@/components/admin/projects/schema';
import { deleteProject } from '@/actions/projects/delete-project';
import { getProject } from '@/app/(admin)/_lib/queries';

export const metadata: Metadata = { title: 'Project details' };

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeader
        title={project.title || 'Untitled project'}
        back={{ href: '/admin/projects', label: 'All projects' }}
      >
        <Button asChild variant="outline">
          <Link href={`/portfolio/${project.id}`} target="_blank" rel="noopener">
            <ExternalLink aria-hidden />
            View on site
          </Link>
        </Button>
        <Button asChild>
          <Link href={`/admin/projects/${project.id}/edit`}>
            <Pencil aria-hidden />
            Edit
          </Link>
        </Button>
        <ConfirmDelete
          noun="project"
          name={project.title}
          onConfirm={deleteProject.bind(null, project.id)}
          redirectTo="/admin/projects"
          withLabel
        />
      </PageHeader>

      <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <dl className="grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">Status</dt>
            <dd className="mt-1">
              <StatusBadge tone={project.status === 'delivered' ? 'green' : 'blue'}>
                {projectStatusLabel[project.status]}
              </StatusBadge>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">Client</dt>
            <dd className="mt-1 text-slate-900">{project.client || 'Not set'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">
              Contact
            </dt>
            <dd className="mt-1 break-all">
              <ContactLink value={project.contact} />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">Created</dt>
            <dd className="mt-1 text-slate-900">{formatDate(project.createdAt) || 'Unknown'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">Updated</dt>
            <dd className="mt-1 text-slate-900">{formatDate(project.updatedAt) || 'Unknown'}</dd>
          </div>
        </dl>

        {project.summary && (
          <section>
            <h2 className="text-sm font-semibold text-slate-900">Summary</h2>
            <p className="mt-1 text-slate-700">{project.summary}</p>
          </section>
        )}

        <section>
          <h2 className="text-sm font-semibold text-slate-900">Description</h2>
          <p className="mt-1 leading-relaxed whitespace-pre-line text-slate-700">
            {project.description}
          </p>
        </section>

        {project.coverImage && (
          <section>
            <h2 className="text-sm font-semibold text-slate-900">Cover image</h2>
            {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of a storage URL */}
            <img
              src={project.coverImage}
              alt=""
              className="mt-2 aspect-video w-full max-w-lg rounded-lg border border-slate-200 object-cover"
            />
          </section>
        )}
      </div>
    </div>
  );
}
