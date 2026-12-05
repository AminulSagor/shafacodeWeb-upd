'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import { deleteInquiry, setInquiryStatus } from '@/actions/inquiries/update-inquiry';
import { inquiryStatuses, isHandled, type InquiryStatus } from './status';

type Props = { id: string; name: string; status: InquiryStatus };

export default function InquiryActions({ id, name, status }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const update = (next: InquiryStatus) =>
    startTransition(async () => {
      const result = await setInquiryStatus(id, next).catch(() => ({
        success: false as const,
        error: 'Network error. Please try again.',
      }));
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success('Status updated.');
      router.refresh();
    });

  return (
    <div className="flex flex-wrap items-center gap-2">
      {!isHandled(status) && (
        <Button onClick={() => update('contacted')} disabled={pending}>
          {pending ? <Loader2 className="animate-spin" aria-hidden /> : <CheckCircle2 aria-hidden />}
          Mark as handled
        </Button>
      )}
      <Select value={status} onValueChange={(v) => update(v as InquiryStatus)} disabled={pending}>
        <SelectTrigger className="w-48 bg-white" aria-label="Inquiry status">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {inquiryStatuses.map((s) => (
            <SelectItem key={s.value} value={s.value}>
              {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <ConfirmDelete
        noun="inquiry"
        name={name}
        onConfirm={() => deleteInquiry(id)}
        redirectTo="/admin/inquiries"
        withLabel
      />
    </div>
  );
}
