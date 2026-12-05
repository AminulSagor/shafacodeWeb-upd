'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import createProject from '@/actions/projects/create-project';
import { updateProject } from '@/actions/projects/edit-project-by-id';
import ImageField, { uploadImage, type ImageValue } from '@/components/admin/shared/image-field';
import type { ActionResult } from '@/components/admin/shared/form-utils';
import { projectCategories } from '@/lib/project-meta';
import { projectSchema, type ProjectFormValues } from './schema';

type Props = {
  /** Present when editing. */
  id?: string;
  initial?: Partial<ProjectFormValues>;
};

export default function ProjectForm({ id, initial }: Props) {
  const router = useRouter();
  const [image, setImage] = useState<ImageValue>({ url: initial?.coverImage ?? '', file: null });
  const [imageError, setImageError] = useState('');

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: initial?.title ?? '',
      summary: initial?.summary ?? '',
      description: initial?.description ?? '',
      client: initial?.client ?? '',
      status: initial?.status ?? 'in-progress',
      contact: initial?.contact ?? '',
      coverImage: initial?.coverImage ?? '',
      category: initial?.category ?? '',
      techStack: initial?.techStack ?? '',
    },
  });
  const submitting = form.formState.isSubmitting;

  const onSubmit = async (values: ProjectFormValues) => {
    setImageError('');
    let coverImage = image.url;
    if (image.file) {
      try {
        coverImage = await uploadImage(image.file, 'project');
        setImage({ url: coverImage, file: null });
      } catch (error) {
        setImageError(error instanceof Error ? error.message : 'Image upload failed.');
        return;
      }
    }

    const payload = { ...values, coverImage };
    let result: ActionResult;
    try {
      result = id ? await updateProject(id, payload) : await createProject(payload);
    } catch {
      result = { success: false, error: 'Network error. Please try again.' };
    }

    if (!result.success) {
      for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
        if (field === 'coverImage') setImageError(message);
        else form.setError(field as keyof ProjectFormValues, { message });
      }
      toast.error(result.error);
      return;
    }
    toast.success(id ? 'Project updated.' : 'Project created.');
    router.push('/admin/projects');
    router.refresh();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
        noValidate
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project title</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Meghswar Courier" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="client"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Client</FormLabel>
                <FormControl>
                  <Input placeholder="Client or company name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="in-progress">In progress</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select
                  onValueChange={(v) => field.onChange(v === 'auto' ? '' : v)}
                  value={field.value || 'auto'}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="auto">Auto (from the title)</SelectItem>
                    {projectCategories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>Shown on the card and used by the portfolio filter.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="techStack"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tech stack (optional)</FormLabel>
                <FormControl>
                  <Input placeholder="Next.js, Firebase, Flutter" {...field} />
                </FormControl>
                <FormDescription>Comma separated, up to 8.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="summary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Summary (optional)</FormLabel>
              <FormControl>
                <Input placeholder="One line shown on portfolio cards" {...field} />
              </FormControl>
              <FormDescription>Up to 200 characters.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="What was the challenge, what did we build, what changed for the client?"
                  className="min-h-40"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="contact"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact or live link (optional)</FormLabel>
              <FormControl>
                <Input placeholder="hello@client.com or https://client.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <ImageField
          label="Cover image (optional)"
          value={image}
          onChange={(next) => {
            setImage(next);
            setImageError('');
          }}
          error={imageError}
          hint="JPG, PNG, WebP, GIF or AVIF, up to 5MB. Shown on the portfolio."
        />

        <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6">
          <Button type="submit" disabled={submitting}>
            {submitting && <Loader2 className="animate-spin" aria-hidden />}
            {id ? 'Save changes' : 'Create project'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/admin/projects')}
            disabled={submitting}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}
