'use client';

import { useEffect, useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { MailOpen, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import {
  deleteApplication,
  setApplicationViewed,
} from '@/actions/job-applications/update-application';

export default function ApplicationActions({
  id,
  name,
  isViewed,
}: {
  id: string;
  name: string;
  isViewed: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const autoMarked = useRef(false);

  // Opening an unread application marks it as viewed once. Done here, not
  // while rendering, so "Mark as unread" is not undone by the next render.
  useEffect(() => {
    if (isViewed || autoMarked.current) return;
    autoMarked.current = true;
    setApplicationViewed(id, true)
      .then((result) => result.success && router.refresh())
      .catch(() => {});
    // Only on first open of this application.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const toggle = () =>
    startTransition(async () => {
      const result = await setApplicationViewed(id, !isViewed).catch(() => ({
        success: false as const,
        error: 'Network error. Please try again.',
      }));
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success(isViewed ? 'Marked as unread.' : 'Marked as viewed.');
      router.refresh();
    });

  return (
    <>
      <Button variant="outline" onClick={toggle} disabled={pending}>
        {isViewed ? <Mail aria-hidden /> : <MailOpen aria-hidden />}
        {isViewed ? 'Mark as unread' : 'Mark as viewed'}
      </Button>
      <ConfirmDelete
        noun="application"
        name={name}
        onConfirm={() => deleteApplication(id)}
        redirectTo="/admin/job-applications"
        withLabel
      />
    </>
  );
}
