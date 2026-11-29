import type { Metadata } from 'next';
import { Handshake, Phone } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import PageHeader from '@/components/admin/shared/page-header';
import EmptyState from '@/components/admin/shared/empty-state';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import { formatDate } from '@/components/admin/shared/form-utils';
import { getAffiliateLeads } from '@/actions/inquiries/affiliate-leads';
import { deleteAffiliateLead } from '@/actions/inquiries/delete-affiliate-lead';

export const metadata: Metadata = { title: 'Affiliate leads' };

export default async function AffiliateLeadsPage() {
  const leads = await getAffiliateLeads();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Affiliate leads"
        description={`People who asked to join the partner program on /affiliate (${leads.length} total).`}
      />
      {leads.length ? (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="pl-5">Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="pr-5 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id} className="align-top">
                  <TableCell className="pl-5 font-medium text-slate-900">
                    {lead.fullName || 'Unnamed'}
                  </TableCell>
                  <TableCell>
                    <a href={`mailto:${lead.email}`} className="text-sky-700 hover:underline">
                      {lead.email}
                    </a>
                    {lead.phone && (
                      <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
                        <Phone className="size-3.5" aria-hidden />
                        {lead.phone}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="max-w-md text-sm whitespace-pre-wrap text-slate-700">
                    {lead.message || <span className="text-slate-400">No message</span>}
                  </TableCell>
                  <TableCell className="text-slate-600">
                    {formatDate(lead.createdAt, true) || 'No date'}
                  </TableCell>
                  <TableCell className="pr-5 text-right">
                    <ConfirmDelete
                      noun="lead"
                      name={lead.fullName}
                      onConfirm={deleteAffiliateLead.bind(null, lead.id)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <EmptyState
          icon={Handshake}
          title="No affiliate leads yet"
          description="Leads from the affiliate page form are saved here."
        />
      )}
    </div>
  );
}
