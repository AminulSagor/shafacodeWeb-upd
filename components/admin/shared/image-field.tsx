'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase-client';

export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;
const IMAGE_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
};
export const IMAGE_ACCEPT = Object.keys(IMAGE_TYPES).join(',');

/** Returns an error message, or null when the file can be uploaded. */
export const checkImageFile = (file: File) => {
  if (!IMAGE_TYPES[file.type]) return 'Use a JPG, PNG, WebP, GIF or AVIF image.';
  if (file.size > IMAGE_MAX_BYTES) return 'Images must be 5MB or smaller.';
  return null;
};

/**
 * Uploads to the public `shafacode` bucket with the anon key (the same bucket
 * the careers form uses) and returns the public URL.
 */
export const uploadImage = async (file: File, prefix: string): Promise<string> => {
  const problem = checkImageFile(file);
  if (problem) throw new Error(problem);
  const random = Math.random().toString(36).slice(2, 8);
  const path = `${prefix}-${Date.now()}-${random}.${IMAGE_TYPES[file.type]}`;
  const bucket = supabase.storage.from('shafacode');
  const { error } = await bucket.upload(path, file, {
    contentType: file.type,
    cacheControl: '31536000',
    upsert: false,
  });
  if (error) throw new Error(`Image upload failed: ${error.message}`);
  return bucket.getPublicUrl(path).data.publicUrl;
};

export type ImageValue = { url: string; file: File | null };

type Props = {
  label: string;
  value: ImageValue;
  onChange: (value: ImageValue) => void;
  error?: string;
  hint?: string;
};

/** Pick, preview and remove an image. The upload itself happens on submit. */
export default function ImageField({ label, value, onChange, error, hint }: Props) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileError, setFileError] = useState('');
  const shownError = fileError || error;
  const objectUrl = useMemo(
    () => (value.file ? URL.createObjectURL(value.file) : null),
    [value.file],
  );
  useEffect(() => () => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }, [objectUrl]);
  const preview = objectUrl || value.url;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-slate-900">
        {label}
      </label>
      {preview ? (
        <div className="relative w-full max-w-md overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
          {/* eslint-disable-next-line @next/next/no-img-element -- local blob or storage preview */}
          <img src={preview} alt="" className="aspect-video w-full object-cover" />
          <Button
            type="button"
            size="icon-sm"
            variant="secondary"
            className="absolute top-2 right-2 shadow"
            onClick={() => {
              onChange({ url: '', file: null });
              if (inputRef.current) inputRef.current.value = '';
            }}
            aria-label="Remove image"
          >
            <X aria-hidden />
          </Button>
        </div>
      ) : null}
      <label
        htmlFor={id}
        className="flex w-full max-w-md cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 bg-white px-4 py-3 text-sm text-slate-600 transition-colors hover:border-slate-400 focus-within:ring-2 focus-within:ring-slate-400"
      >
        <ImagePlus className="size-5 text-slate-400" aria-hidden />
        <span>{value.file ? value.file.name : preview ? 'Replace image' : 'Choose an image'}</span>
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={IMAGE_ACCEPT}
          className="sr-only"
          aria-invalid={Boolean(shownError)}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const problem = checkImageFile(file);
            setFileError(problem ?? '');
            if (problem) {
              e.target.value = '';
              return;
            }
            onChange({ url: value.url, file });
          }}
        />
      </label>
      {hint && !shownError && <p className="text-xs text-slate-500">{hint}</p>}
      {shownError && <p className="text-sm text-red-600">{shownError}</p>}
    </div>
  );
}
