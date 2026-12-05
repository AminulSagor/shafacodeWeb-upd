import type { Metadata } from 'next';
import PageHeader from '@/components/admin/shared/page-header';
import ProjectForm from '@/components/admin/projects/project-form';

export const metadata: Metadata = { title: 'Create project' };

export default function CreateProjectPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeader
        title="Create project"
        back={{ href: '/admin/projects', label: 'All projects' }}
      />
      <ProjectForm />
    </div>
  );
}
