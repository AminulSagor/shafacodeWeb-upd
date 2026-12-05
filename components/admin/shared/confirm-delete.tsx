'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import type { ActionResult } from './form-utils';

type Props = {
  /** What is being deleted, e.g. "project". */
  noun: string;
  /** Name shown in the dialog, e.g. the title. */
  name: string;
  onConfirm: () => Promise<ActionResult>;
  /** Where to go after deleting; refreshes the current page when omitted. */
  redirectTo?: string;
  /** Show a labelled button instead of an icon button. */
  withLabel?: boolean;
  extraWarning?: string;
};

export default function ConfirmDelete({
  noun,
  name,
  onConfirm,
  redirectTo,
  withLabel,
  extraWarning,
}: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const confirm = () =>
    startTransition(async () => {
      let result: ActionResult;
      try {
        result = await onConfirm();
      } catch {
        result = { success: false, error: 'Network error. Please try again.' };
      }
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success(`Deleted ${noun}.`);
      setOpen(false);
      if (redirectTo) router.push(redirectTo);
      router.refresh();
    });

  return (
    <AlertDialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
      <AlertDialogTrigger asChild>
        {withLabel ? (
          <Button variant="outline" className="text-red-600 hover:text-red-700">
            <Trash2 aria-hidden />
            Delete
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="icon-sm"
            className="text-slate-500 hover:bg-red-50 hover:text-red-600"
            aria-label={`Delete ${noun} ${name}`}
            title="Delete"
          >
            <Trash2 aria-hidden />
          </Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this {noun}?</AlertDialogTitle>
          <AlertDialogDescription>
            <span className="font-medium text-slate-900">{name || `Untitled ${noun}`}</span> will
            be removed permanently. This cannot be undone.
            {extraWarning ? ` ${extraWarning}` : ''}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
          <Button variant="destructive" onClick={confirm} disabled={pending}>
            {pending && <Loader2 className="animate-spin" aria-hidden />}
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
