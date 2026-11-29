import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, FolderOpen, LayoutGrid, Loader, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import StatCard from '@/components/admin/shared/stat-card';
import EmptyState from '@/components/admin/shared/empty-state';
import ProjectsList from '@/components/admin/projects/projects-list';
import { listProjects } from '@/app/(admin)/_lib/queries';

export const metadata: Metadata = { title: 'Projects' };

export default async function ProjectsPage() {
  const projects = await listProjects();
  const delivered = projects.filter((p) => p.status === 'delivered').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Case studies and client work shown on the portfolio and the home page."
      >
        <Button asChild>
          <Link href="/admin/projects/create">
            <Plus aria-hidden />
            Create new project
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total projects" value={projects.length} icon={LayoutGrid} />
        <StatCard label="Delivered" value={delivered} icon={CheckCircle2} tone="green" />
        <StatCard
          label="In progress"
          value={projects.length - delivered}
          icon={Loader}
          tone="blue"
        />
      </div>

      {projects.length ? (
        <ProjectsList projects={projects} />
      ) : (
        <EmptyState
          icon={FolderOpen}
          title="No projects yet"
          description="Projects you add here appear on the portfolio page and in Recent Work on the home page."
          action={{ href: '/admin/projects/create', label: 'Create your first project' }}
        />
      )}
    </div>
  );
}
