import Link from 'next/link';
import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminNotFound() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
      <SearchX className="size-10 text-slate-300" aria-hidden />
      <h1 className="mt-4 text-lg font-semibold text-slate-900">Not found</h1>
      <p className="mt-1 max-w-md text-sm text-slate-500">
        This item does not exist or was deleted.
      </p>
      <Button asChild className="mt-6">
        <Link href="/admin">Back to dashboard</Link>
      </Button>
    </div>
  );
}
