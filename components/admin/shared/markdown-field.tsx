'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Textarea } from '@/components/ui/textarea';
import { FormControl } from '@/components/ui/form';

type Props = React.ComponentProps<typeof Textarea> & { value: string };

/** Markdown textarea with a live preview beside it (stacked on small screens). */
export default function MarkdownField({ value, ...props }: Props) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <FormControl>
        <Textarea value={value} className="min-h-96 font-mono text-sm" {...props} />
      </FormControl>
      <div
        className="prose prose-slate prose-sm max-h-160 min-h-96 max-w-none overflow-auto rounded-md border border-slate-200 bg-slate-50 p-4"
        aria-label="Preview"
      >
        {value.trim() ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
        ) : (
          <p className="text-slate-400">The preview appears here.</p>
        )}
      </div>
    </div>
  );
}
