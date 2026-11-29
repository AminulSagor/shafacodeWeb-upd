import Link from 'next/link';
import { cn } from '@/lib/utils';

type Props = {
  page: number;
  pageSize: number;
  total: number;
  noun: string;
  /** Builds the href for a page number, keeping the other filters. */
  hrefFor: (page: number) => string;
};

/** "Showing 1 to 10 of 42" with Previous / page numbers / Next links. */
export default function Pager({ page, pageSize, total, noun, hrefFor }: Props) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total ? (page - 1) * pageSize + 1 : 0;
  const to = Math.min(total, page * pageSize);
  const numbers = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1,
  );

  const linkClass =
    'inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:outline-none';
  const disabledClass =
    'inline-flex h-8 items-center justify-center rounded-md border border-slate-100 px-3 text-sm text-slate-300';

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3"
    >
      <p className="text-sm text-slate-600">
        Showing {from} to {to} of {total} {noun}
      </p>
      {pages > 1 && (
        <div className="flex items-center gap-1">
          {page > 1 ? (
            <Link href={hrefFor(page - 1)} className={linkClass}>
              Previous
            </Link>
          ) : (
            <span className={disabledClass}>Previous</span>
          )}
          {numbers.map((n, i) => (
            <span key={n} className="flex items-center gap-1">
              {i > 0 && n - numbers[i - 1] > 1 && <span className="px-1 text-slate-400">…</span>}
              <Link
                href={hrefFor(n)}
                aria-current={n === page ? 'page' : undefined}
                className={cn(linkClass, n === page && 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800')}
              >
                {n}
              </Link>
            </span>
          ))}
          {page < pages ? (
            <Link href={hrefFor(page + 1)} className={linkClass}>
              Next
            </Link>
          ) : (
            <span className={disabledClass}>Next</span>
          )}
        </div>
      )}
    </nav>
  );
}

/** Parses ?page=, clamped to the valid range. */
export const parsePage = (value: string | string[] | undefined, total: number, pageSize: number) => {
  const raw = Number(Array.isArray(value) ? value[0] : value);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return Number.isInteger(raw) && raw >= 1 ? Math.min(raw, pages) : 1;
};
