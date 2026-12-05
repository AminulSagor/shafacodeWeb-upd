import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Mail, MessageCircle, Paperclip, Phone, Reply } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import StatusBadge from '@/components/admin/shared/status-badge';
import InquiryActions from '@/components/admin/inquiries/inquiry-actions';
import { replyHref } from '@/components/admin/inquiries/inquiries-table';
import { budgetLabel, packageLabel, projectTypeLabel } from '@/components/admin/inquiries/labels';
import { statusMeta } from '@/components/admin/inquiries/status';
import { formatDate } from '@/components/admin/shared/form-utils';
import { getInquiryById } from '@/actions/inquiries/get-inquiries';

export const metadata: Metadata = { title: 'Inquiry details' };

export default async function InquiryDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const inquiry = await getInquiryById(id);
  if (!inquiry) notFound();

  const status = statusMeta(inquiry.status);
  const digits = inquiry.phone.replace(/[^\d+]/g, '');
  const whatsapp = digits.replace(/^\+/, '');
  const facts: [string, string][] = [
    ['Company', inquiry.company || 'Not given'],
    ['Project type', projectTypeLabel(inquiry.projectType)],
    ['Budget range', budgetLabel(inquiry.budget)],
    ['Package', packageLabel(inquiry.package) || 'None selected'],
    ['Submitted', formatDate(inquiry.createdAt, true) || 'Unknown'],
    ['Handled', inquiry.handledAt ? formatDate(inquiry.handledAt, true) : 'Not yet'],
    ['Email notification', inquiry.mailSent ? 'Sent to the team inbox' : 'Not sent (saved here only)'],
  ];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <PageHeader
        title={inquiry.name || 'Unnamed inquiry'}
        description={inquiry.company || undefined}
        back={{ href: '/admin/inquiries', label: 'All inquiries' }}
      >
        <InquiryActions id={inquiry.id} name={inquiry.name} status={inquiry.status} />
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <aside className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
          <div className="space-y-2 text-sm">
            <a
              href={`mailto:${inquiry.email}`}
              className="flex items-center gap-2 break-all text-sky-700 hover:underline"
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              {inquiry.email}
            </a>
            {inquiry.phone && (
              <a
                href={`tel:${digits}`}
                className="flex items-center gap-2 text-sky-700 hover:underline"
              >
                <Phone className="size-4 shrink-0" aria-hidden />
                {inquiry.phone}
              </a>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm">
              <a href={replyHref(inquiry)}>
                <Reply aria-hidden />
                Reply by email
              </a>
            </Button>
            {whatsapp.length >= 7 && (
              <Button asChild size="sm" variant="outline">
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden />
                  WhatsApp
                </a>
              </Button>
            )}
          </div>
          <dl className="space-y-3 border-t border-slate-100 pt-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                  {label}
                </dt>
                <dd className="mt-0.5 text-sm text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-sm font-semibold text-slate-900">Project description</h2>
            <p className="mt-3 text-sm leading-relaxed break-words whitespace-pre-wrap text-slate-700">
              {inquiry.description || 'No description.'}
            </p>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-sm font-semibold text-slate-900">Attachments</h2>
            {inquiry.attachments.length ? (
              <>
                <ul className="mt-3 space-y-1.5">
                  {inquiry.attachments.map((file, i) => (
                    <li key={`${file}-${i}`} className="flex items-center gap-2 text-sm text-slate-700">
                      <Paperclip className="size-4 text-slate-400" aria-hidden />
                      {file}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-slate-500">
                  Files are not stored on the site. They were attached to the notification email
                  {inquiry.mailSent ? '' : ', which was not sent, so ask the client to send them again'}.
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-slate-500">No files attached.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
