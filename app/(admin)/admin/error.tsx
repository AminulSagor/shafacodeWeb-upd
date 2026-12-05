'use client';

import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-white px-6 py-16 text-center">
      <AlertTriangle className="size-10 text-red-400" aria-hidden />
      <h1 className="mt-4 text-lg font-semibold text-slate-900">This page could not load</h1>
      <p className="mt-1 max-w-md text-sm text-slate-500">
        The database did not answer. Your data is safe; please try again in a moment.
      </p>
      <Button className="mt-6" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
