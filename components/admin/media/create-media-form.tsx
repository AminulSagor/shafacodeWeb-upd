'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import createMedia from '@/actions/media/create-media';
import ImageField, { uploadImage, type ImageValue } from '@/components/admin/shared/image-field';
import CopyButton from './copy-button';

export default function CreateMediaForm() {
  const router = useRouter();
  const [image, setImage] = useState<ImageValue>({ url: '', file: null });
  const [error, setError] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const upload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!image.file) {
      setError('Choose an image to upload.');
      return;
    }
    setLoading(true);
    try {
      const url = await uploadImage(image.file, 'media');
      const result = await createMedia({ url });
      if (!result.success) throw new Error(result.error);
      setUploadedUrl(url);
      setImage({ url: '', file: null });
      toast.success('Uploaded to the media library.');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={upload}
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
      noValidate
    >
      <ImageField
        label="Image"
        value={image}
        onChange={(next) => {
          setImage(next);
          setError('');
        }}
        error={error}
        hint="JPG, PNG, WebP, GIF or AVIF, up to 5MB."
      />
      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="animate-spin" aria-hidden />}
        {loading ? 'Uploading...' : 'Upload image'}
      </Button>

      {uploadedUrl && (
        <div className="space-y-2 border-t border-slate-100 pt-6">
          <p className="text-sm font-medium text-slate-900">Public URL</p>
          <div className="flex items-center gap-2">
            <input
              value={uploadedUrl}
              readOnly
              aria-label="Public URL"
              className="h-9 min-w-0 flex-1 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700"
            />
            <CopyButton text={uploadedUrl} />
          </div>
        </div>
      )}
    </form>
  );
}
