import Link from 'next/link';
import { Eye, Paperclip, Phone, Reply } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/admin/shared/status-badge';
import { formatDate } from '@/components/admin/shared/form-utils';
import type { Inquiry } from '@/actions/inquiries/get-inquiries';
import { budgetLabel, projectTypeLabel, timeAgo } from './labels';
import { statusMeta } from './status';

export const replyHref = (inquiry: Pick<Inquiry, 'email' | 'name'>) =>
  `mailto:${inquiry.email}?subject=${encodeURIComponent(
    `Re: your project inquiry to ShafaCode`,
  )}&body=${encodeURIComponent(`Hi ${inquiry.name.split(' ')[0] || 'there'},\n\n`)}`;

type Props = { inquiries: Inquiry[]; footer?: React.ReactNode; now: number };

export default function InquiriesTable({ inquiries, footer, now }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead className="pl-5">Client &amp; company</TableHead>
            <TableHead>Contact info</TableHead>
            <TableHead>Project type</TableHead>
            <TableHead>Budget range</TableHead>
            <TableHead>Date submitted</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="pr-5 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inquiries.map((inq) => {
            const status = statusMeta(inq.status);
            const isNew = inq.status === 'new';
            return (
              <TableRow key={inq.id} className="align-top">
                <TableCell className="max-w-48 pl-5 whitespace-normal">
                  <Link
                    href={`/admin/inquiries/${inq.id}`}
                    className={
                      isNew
                        ? 'font-semibold text-slate-900 hover:underline'
                        : 'font-medium text-slate-900 hover:underline'
                    }
                  >
                    {inq.name || 'Unnamed'}
                  </Link>
                  {inq.company && <p className="text-sm text-slate-500">{inq.company}</p>}
                </TableCell>
                <TableCell className="max-w-60 whitespace-normal">
                  <a href={`mailto:${inq.email}`} className="break-all text-slate-900 hover:underline">
                    {inq.email}
                  </a>
                  {inq.phone && (
                    <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
                      <Phone className="size-3.5" aria-hidden />
                      {inq.phone}
                    </p>
                  )}
                </TableCell>
                <TableCell>
                  <StatusBadge>{projectTypeLabel(inq.projectType)}</StatusBadge>
                  {inq.attachments.length > 0 && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <Paperclip className="size-3" aria-hidden />
                      {inq.attachments.length} file{inq.attachments.length === 1 ? '' : 's'}
                    </p>
                  )}
                </TableCell>
                <TableCell className="max-w-36 whitespace-normal text-slate-700">
                  {budgetLabel(inq.budget)}
                </TableCell>
                <TableCell className="text-slate-700">
                  {formatDate(inq.createdAt) || 'No date'}
                  <p className="text-xs text-slate-500">{timeAgo(inq.createdAt, now)}</p>
                </TableCell>
                <TableCell>
                  <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
                  {!inq.mailSent && (
                    <p className="mt-1 text-xs text-amber-700" title="The notification email was not sent">
                      Email not sent
                    </p>
                  )}
                </TableCell>
                <TableCell className="pr-5">
                  <div className="flex justify-end gap-1">
                    <Button asChild variant="ghost" size="icon-sm" title="View details">
                      <Link
                        href={`/admin/inquiries/${inq.id}`}
                        aria-label={`View inquiry from ${inq.name}`}
                      >
                        <Eye aria-hidden />
                      </Link>
                    </Button>
                    {inq.email && (
                      <Button asChild variant="ghost" size="icon-sm" title="Reply by email">
                        <a href={replyHref(inq)} aria-label={`Reply to ${inq.name} by email`}>
                          <Reply aria-hidden />
                        </a>
                      </Button>
                    )}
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
