import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import StatusBadge from '@/components/admin/shared/status-badge';
import ContactLink from '@/components/admin/shared/contact-link';
import ApplicationActions from '@/components/admin/job-applications/application-actions';
import { formatDate } from '@/components/admin/shared/form-utils';
import { getApplicationById } from '@/actions/job-applications/get-applications-by-id';

export const metadata: Metadata = { title: 'Application details' };

export default async function ApplicationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const app = await getApplicationById(id);
  if (!app) notFound();

  const role = app.jobTitle || app.subject.replace(/^Application for /, '');
  const facts: [string, React.ReactNode][] = [
    ['Role', role || 'Unknown'],
    ['Submitted', formatDate(app.createdAt, true) || 'Unknown'],
    ['Location', app.location || 'Not given'],
    ['Experience', app.experience || 'Not given'],
    ['Primary expertise', app.expertise || 'Not given'],
    ['Portfolio', <ContactLink key="p" value={app.portfolioUrl} />],
    ['LinkedIn', <ContactLink key="l" value={app.linkedinUrl} />],
    ['GitHub', <ContactLink key="g" value={app.githubUrl} />],
  ];
  // Newer applications store the message separately; older ones only have coverLetter.
  const letter = app.message || app.coverLetter;
  const isPdf = /\.pdf($|\?)/i.test(app.resumeUrl);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <PageHeader
        title={app.name || 'Unnamed applicant'}
        description={app.subject}
        back={{ href: '/admin/job-applications', label: 'All applications' }}
      >
        <ApplicationActions id={app.id} name={app.name} isViewed={app.isViewed} />
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-1">
          <StatusBadge tone={app.isViewed ? 'green' : 'amber'}>
            {app.isViewed ? 'Viewed' : 'Unread'}
          </StatusBadge>
          <div className="space-y-2 text-sm">
            {app.email && (
              <a
                href={`mailto:${app.email}`}
                className="flex items-center gap-2 break-all text-sky-700 hover:underline"
              >
                <Mail className="size-4 shrink-0" aria-hidden />
                {app.email}
              </a>
            )}
            {app.phone && (
              <a
                href={`tel:${app.phone.replace(/[^\d+]/g, '')}`}
                className="flex items-center gap-2 text-sky-700 hover:underline"
              >
                <Phone className="size-4 shrink-0" aria-hidden />
                {app.phone}
              </a>
            )}
          </div>
          <dl className="space-y-3 border-t border-slate-100 pt-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                  {label}
                </dt>
                <dd className="mt-0.5 text-sm break-all text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-sm font-semibold text-slate-900">Cover letter</h2>
            {letter ? (
              <div className="prose prose-slate prose-sm mt-3 max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{letter}</ReactMarkdown>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-500">No cover letter.</p>
            )}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-900">Resume</h2>
              {app.resumeUrl && (
                <Button asChild variant="outline" size="sm">
                  <a href={app.resumeUrl} target="_blank" rel="noopener noreferrer">
                    <Download aria-hidden />
                    {app.resumeName || 'Open resume'}
                  </a>
                </Button>
              )}
            </div>
            {app.resumeUrl && isPdf ? (
              <iframe
                src={app.resumeUrl}
                title={`Resume of ${app.name}`}
                className="mt-4 h-200 w-full rounded-md border border-slate-200"
              />
            ) : (
              <p className="mt-2 text-sm text-slate-500">
                {app.resumeUrl
                  ? 'Preview is available for PDF files only. Use the button to download.'
                  : 'No resume was attached.'}
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
