import type { Metadata } from 'next';
import { Inbox, MailWarning, MessagesSquare, Search, Sparkles, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import StatCard from '@/components/admin/shared/stat-card';
import EmptyState from '@/components/admin/shared/empty-state';
import UrlSelect from '@/components/admin/shared/url-select';
import Pager, { parsePage } from '@/components/admin/shared/pager';
import InquiriesTable from '@/components/admin/inquiries/inquiries-table';
import { formatDuration, projectTypeOptions } from '@/components/admin/inquiries/labels';
import { inquiryStatuses } from '@/components/admin/inquiries/status';
import { getInquiries } from '@/actions/inquiries/get-inquiries';

export const metadata: Metadata = { title: 'Contact inquiries' };

const PAGE_SIZE = 10;
const first = (v: string | string[] | undefined) => ((Array.isArray(v) ? v[0] : v) ?? '').trim();

export default async function InquiriesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = first(params.q).slice(0, 100);
  const type = first(params.type);
  const status = first(params.status);

  const inquiries = await getInquiries();
  // eslint-disable-next-line react-hooks/purity -- request-time page, "now" is per request
  const now = Date.now();

  const monthAgo = now - 30 * 24 * 3_600_000;
  const lastMonth = inquiries.filter((i) => new Date(i.createdAt).getTime() >= monthAgo).length;
  const newCount = inquiries.filter((i) => i.status === 'new').length;
  const notMailed = inquiries.filter((i) => !i.mailSent).length;
  const responseTimes = inquiries
    .filter((i) => i.handledAt && i.createdAt)
    .map((i) => new Date(i.handledAt).getTime() - new Date(i.createdAt).getTime())
    .filter((ms) => Number.isFinite(ms) && ms >= 0);
  const avgResponse = responseTimes.length
    ? formatDuration(responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length)
    : 'None yet';

  const needle = q.toLowerCase();
  const filtered = inquiries.filter(
    (i) =>
      (!needle ||
        [i.name, i.company, i.email, i.phone].some((f) => f.toLowerCase().includes(needle))) &&
      (!type || i.projectType === type) &&
      (!status || i.status === status),
  );
  const page = parsePage(params.page, filtered.length, PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hrefFor = (n: number) => {
    const query = new URLSearchParams();
    if (q) query.set('q', q);
    if (type) query.set('type', type);
    if (status) query.set('status', status);
    if (n > 1) query.set('page', String(n));
    const s = query.toString();
    return s ? `/admin/inquiries?${s}` : '/admin/inquiries';
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contact inquiries"
        description="Review and manage incoming project estimates from the contact page."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total inquiries"
          value={inquiries.length}
          hint={`${lastMonth} in the last 30 days`}
          icon={MessagesSquare}
          tone="blue"
        />
        <StatCard
          label="New submissions"
          value={newCount}
          hint={newCount ? 'Requires review' : 'All caught up'}
          icon={Sparkles}
          tone={newCount ? 'green' : 'slate'}
        />
        <StatCard
          label="Email not delivered"
          value={notMailed}
          hint="Only saved here, check these"
          icon={MailWarning}
          tone={notMailed ? 'amber' : 'slate'}
        />
        <StatCard
          label="Avg. response time"
          value={avgResponse}
          hint="From submission to contacted"
          icon={Timer}
        />
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs lg:flex-row lg:items-center">
        <form action="/admin/inquiries" method="get" className="flex flex-1 gap-2" role="search">
          {type && <input type="hidden" name="type" value={type} />}
          {status && <input type="hidden" name="status" value={status} />}
          <label className="relative flex-1">
            <span className="sr-only">Search inquiries</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search by name, company, email or phone..."
              className="h-9 w-full rounded-md border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm outline-none focus-visible:border-slate-400 focus-visible:ring-2 focus-visible:ring-slate-300"
            />
          </label>
          <Button type="submit" variant="outline">
            Search
          </Button>
        </form>
        <div className="flex flex-col gap-2 sm:flex-row">
          <UrlSelect
            param="type"
            label="Filter by project type"
            allLabel="All project types"
            options={projectTypeOptions}
          />
          <UrlSelect
            param="status"
            label="Filter by status"
            allLabel="Any status"
            options={inquiryStatuses.map((s) => ({ value: s.value, label: s.label }))}
          />
        </div>
      </div>

      {visible.length ? (
        <InquiriesTable
          inquiries={visible}
          now={now}
          footer={
            <Pager
              page={page}
              pageSize={PAGE_SIZE}
              total={filtered.length}
              noun="inquiries"
              hrefFor={hrefFor}
            />
          }
        />
      ) : (
        <EmptyState
          icon={Inbox}
          title={inquiries.length ? 'No inquiries match these filters' : 'No inquiries yet'}
          description={
            inquiries.length
              ? 'Try a different search, project type or status.'
              : 'Messages sent from the contact page are saved here, even when the email fails.'
          }
          action={
            inquiries.length && (q || type || status)
              ? { href: '/admin/inquiries', label: 'Clear filters' }
              : undefined
          }
        />
      )}
    </div>
  );
}
