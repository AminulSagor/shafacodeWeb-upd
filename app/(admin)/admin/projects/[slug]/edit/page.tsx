import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/admin/shared/page-header';
import ProjectForm from '@/components/admin/projects/project-form';
import { getProject } from '@/app/(admin)/_lib/queries';

export const metadata: Metadata = { title: 'Edit project' };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeader
        title="Edit project"
        description={project.title}
        back={{ href: `/admin/projects/${project.id}`, label: 'Project details' }}
      />
      <ProjectForm
        id={project.id}
        initial={{
          title: project.title,
          summary: project.summary,
          description: project.description,
          client: project.client,
          status: project.status,
          contact: project.contact,
          coverImage: project.coverImage,
          category: project.category,
          techStack: project.techStack,
        }}
      />
    </div>
  );
}
