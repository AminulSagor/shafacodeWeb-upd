'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import ImageField, { uploadImage, type ImageValue } from '@/components/admin/shared/image-field';
import type { ActionResult } from '@/components/admin/shared/form-utils';
import { updateVideoStories } from '@/actions/video-stories/update-video-stories';
import {
  STORY_SLOTS,
  videoStoriesFormSchema,
  type VideoStoriesFormValues,
  type VideoStoriesSettings,
} from '@/data/video-stories';

const card = 'space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs';

/** The on/off switch for the home page section, and up to three stories. */
export default function VideoStoriesForm({ initial }: { initial: VideoStoriesSettings }) {
  const router = useRouter();
  const [covers, setCovers] = useState<ImageValue[]>(
    initial.stories.map((s) => ({ url: s.cover, file: null }))
  );
  const [coverErrors, setCoverErrors] = useState<string[]>(() => Array(STORY_SLOTS).fill(''));

  const form = useForm<VideoStoriesFormValues>({
    resolver: zodResolver(videoStoriesFormSchema),
    defaultValues: {
      enabled: initial.enabled,
      stories: initial.stories.map((s) => ({
        name: s.name,
        role: s.role,
        quote: s.quote,
        video: s.youtubeId ? `https://youtu.be/${s.youtubeId}` : '',
        duration: s.duration,
      })),
    },
  });
  const submitting = form.formState.isSubmitting;
  const enabled = useWatch({ control: form.control, name: 'enabled' });

  const onSubmit = async (values: VideoStoriesFormValues) => {
    setCoverErrors(Array(STORY_SLOTS).fill(''));
    const urls = covers.map((c) => c.url);
    for (let i = 0; i < covers.length; i++) {
      const file = covers[i].file;
      if (!file) continue;
      try {
        const url = await uploadImage(file, 'video-story');
        urls[i] = url;
        // Keep each finished upload, so a retry after a later failure does not upload it again.
        setCovers((c) => c.map((x, k) => (k === i ? { url, file: null } : x)));
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Image upload failed.';
        setCoverErrors((e) => e.map((x, k) => (k === i ? message : x)));
        return;
      }
    }

    let result: ActionResult;
    try {
      result = await updateVideoStories({
        enabled: values.enabled,
        stories: values.stories.map((s, i) => ({ ...s, cover: urls[i] })),
      });
    } catch {
      result = { success: false, error: 'Network error. Please try again.' };
    }
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(values.enabled ? 'Saved. The section is live on the home page.' : 'Saved. The section is hidden.');
    router.refresh();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <div className={card}>
          <FormField
            control={form.control}
            name="enabled"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-start justify-between gap-6">
                  <div className="space-y-1">
                    <FormLabel className="text-base">Show on the home page</FormLabel>
                    <FormDescription>
                      {enabled
                        ? 'Visitors see the Video Success Stories section, below the testimonials.'
                        : 'The section is hidden. Turn it on once the client videos are ready.'}
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {Array.from({ length: STORY_SLOTS }, (_, i) => (
          <fieldset key={i} className={card}>
            <legend className="sr-only">Story {i + 1}</legend>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Story {i + 1}</h2>
                <p className="mt-1 text-sm text-slate-600">
                  A story without a name is not shown. Clear it to leave this card out.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={submitting}
                onClick={() => {
                  for (const key of ['name', 'role', 'quote', 'video', 'duration'] as const) {
                    form.setValue(`stories.${i}.${key}`, '', { shouldDirty: true });
                  }
                  form.clearErrors(`stories.${i}`);
                  setCovers((c) => c.map((x, k) => (k === i ? { url: '', file: null } : x)));
                  setCoverErrors((e) => e.map((x, k) => (k === i ? '' : x)));
                }}
              >
                Clear story
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name={`stories.${i}.name`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Fahad Ahmed" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`stories.${i}.role`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role and company</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Founder, Kickscore" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name={`stories.${i}.quote`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quote</FormLabel>
                  <FormControl>
                    <Textarea rows={3} placeholder="One or two sentences from the video" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-6 md:grid-cols-[1fr_10rem]">
              <FormField
                control={form.control}
                name={`stories.${i}.video`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>YouTube link</FormLabel>
                    <FormControl>
                      <Input inputMode="url" placeholder="https://youtu.be/…" {...field} />
                    </FormControl>
                    <FormDescription>
                      Public or unlisted. Without a link the card shows &ldquo;Video soon&rdquo;.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`stories.${i}.duration`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Length</FormLabel>
                    <FormControl>
                      <Input placeholder="2:14" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <ImageField
              label="Cover image"
              value={covers[i]}
              onChange={(v) => setCovers((c) => c.map((x, k) => (k === i ? v : x)))}
              error={coverErrors[i]}
              hint="A still from the video works best (4:3 or wider)."
            />
          </fieldset>
        ))}

        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={submitting}>
            {submitting && <Loader2 className="animate-spin" aria-hidden />}
            Save changes
          </Button>
        </div>
      </form>
    </Form>
  );
}
