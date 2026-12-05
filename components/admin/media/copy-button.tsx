'use client';

import { Copy } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';

export default function CopyButton({ text }: { text: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('URL copied.');
    } catch {
      toast.error('Could not copy. Select the URL and copy it manually.');
    }
  };
  return (
    <Button type="button" size="icon-sm" variant="outline" onClick={copy} aria-label="Copy URL" title="Copy URL">
      <Copy aria-hidden />
    </Button>
  );
}
