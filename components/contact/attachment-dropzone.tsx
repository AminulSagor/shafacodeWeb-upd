'use client';

import { useId, useState, type ChangeEvent, type DragEvent } from 'react';
import Image from 'next/image';
import { Paperclip, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  ATTACHMENT_ACCEPT,
  ATTACHMENT_MAX_BYTES,
  ATTACHMENT_MAX_FILES,
} from './contact-schema';

type Props = {
  files: File[];
  onChange: (files: File[]) => void;
  disabled?: boolean;
};

const allowed = new Set(ATTACHMENT_ACCEPT.split(','));
const extensionOf = (name: string) => {
  const dot = name.lastIndexOf('.');
  return dot === -1 ? '' : name.slice(dot).toLowerCase();
};

export const formatBytes = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/** Figma: Contact Page > Attachment Upload Zone (1:1113). */
const AttachmentDropzone = ({ files, onChange, disabled }: Props) => {
  const inputId = useId();
  const hintId = useId();
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addFiles = (incoming: File[]) => {
    if (!incoming.length) return;
    const rejected = incoming.filter((f) => !allowed.has(extensionOf(f.name)));
    const accepted = incoming.filter((f) => allowed.has(extensionOf(f.name)));
    const next = [...files];
    for (const f of accepted) {
      if (!next.some((n) => n.name === f.name && n.size === f.size)) next.push(f);
    }
    const total = next.reduce((sum, f) => sum + f.size, 0);

    if (next.length > ATTACHMENT_MAX_FILES) {
      setError(`You can attach up to ${ATTACHMENT_MAX_FILES} files.`);
      return;
    }
    if (total > ATTACHMENT_MAX_BYTES) {
      setError('Attachments can be 4MB in total at most.');
      return;
    }
    setError(
      rejected.length
        ? `Skipped ${rejected.map((f) => f.name).join(', ')}: file type not supported.`
        : null
    );
    onChange(next);
  };

  const onInput = (e: ChangeEvent<HTMLInputElement>) => {
    addFiles(Array.from(e.target.files ?? []));
    e.target.value = '';
  };

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    addFiles(Array.from(e.dataTransfer.files));
  };

  const remove = (index: number) => {
    setError(null);
    onChange(files.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium leading-3.5 tracking-wider text-zinc-200">
        Attachments
      </span>
      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          'group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/20 px-6 py-8 text-center transition-colors duration-300 hover:border-brand/40 hover:bg-white/2 focus-within:border-brand/60 focus-within:ring-2 focus-within:ring-brand/25',
          dragging && 'border-brand/60 bg-brand/5',
          disabled && 'pointer-events-none opacity-60'
        )}
      >
        <Image
          src="/contact/upload-cloud.svg"
          alt=""
          width={33}
          height={24}
          className={cn(
            'mb-2 transition-transform duration-300 ease-out-expo motion-safe:group-hover:-translate-y-1',
            dragging && 'motion-safe:-translate-y-1'
          )}
        />
        <span className="mb-1 text-base leading-6 text-white">
          {dragging ? 'Drop files to attach' : 'Drag and drop files here'}
        </span>
        <span id={hintId} className="text-sm font-medium leading-3.5 tracking-wider text-body">
          or click to browse (Max 4MB)
        </span>
        <input
          id={inputId}
          type="file"
          multiple
          accept={ATTACHMENT_ACCEPT}
          onChange={onInput}
          disabled={disabled}
          aria-describedby={hintId}
          className="sr-only"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-300">
          {error}
        </p>
      )}

      {files.length > 0 && (
        <ul className="flex flex-col gap-2" aria-label="Attached files">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${file.size}`}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm"
            >
              <Paperclip className="size-4 shrink-0 text-brand" aria-hidden />
              <span className="min-w-0 flex-1 truncate text-white">{file.name}</span>
              <span className="shrink-0 text-body">{formatBytes(file.size)}</span>
              <button
                type="button"
                onClick={() => remove(i)}
                disabled={disabled}
                aria-label={`Remove ${file.name}`}
                className="rounded-md p-1 text-body outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <X className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AttachmentDropzone;
