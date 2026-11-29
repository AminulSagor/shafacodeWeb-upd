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
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import createBlog from '@/actions/blogs/create-blog';
import { updateBlog } from '@/actions/blogs/update-bolg-by-id';
import ImageField, { uploadImage, type ImageValue } from '@/components/admin/shared/image-field';
import MarkdownField from '@/components/admin/shared/markdown-field';
import { slugify, type ActionResult } from '@/components/admin/shared/form-utils';
import { blogCategories, blogSchema, type BlogFormValues } from './schema';

type Props = {
  id?: string;
  initial?: Partial<BlogFormValues>;
};

export default function BlogForm({ id, initial }: Props) {
  const router = useRouter();
  const editing = Boolean(id);
  // New posts keep the slug in sync with the title until the slug is edited by hand.
  const [slugTouched, setSlugTouched] = useState(editing);
  const [image, setImage] = useState<ImageValue>({ url: initial?.coverImage ?? '', file: null });
  const [imageError, setImageError] = useState('');

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: initial?.title ?? '',
      slug: initial?.slug ?? '',
      category: initial?.category ?? '',
      excerpt: initial?.excerpt ?? '',
      content: initial?.content ?? '',
      author: initial?.author ?? '',
      isFeatured: initial?.isFeatured ?? false,
      coverImage: initial?.coverImage ?? '',
    },
  });
  const submitting = form.formState.isSubmitting;
  const category = useWatch({ control: form.control, name: 'category' });
  const categoryOptions =
    category && !blogCategories.some((c) => c.value === category)
      ? [...blogCategories, { value: category, label: category }]
      : blogCategories;

  const onSubmit = async (values: BlogFormValues) => {
    setImageError('');
    let coverImage = image.url;
    if (image.file) {
      try {
        coverImage = await uploadImage(image.file, 'blog');
        setImage({ url: coverImage, file: null });
      } catch (error) {
        setImageError(error instanceof Error ? error.message : 'Image upload failed.');
        return;
      }
    }

    const payload = { ...values, coverImage };
    let result: ActionResult;
    try {
      result = id ? await updateBlog(id, payload) : await createBlog(payload);
    } catch {
      result = { success: false, error: 'Network error. Please try again.' };
    }
    if (!result.success) {
      for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
        if (field === 'coverImage') setImageError(message);
        else form.setError(field as keyof BlogFormValues, { message }, { shouldFocus: true });
      }
      toast.error(result.error);
      return;
    }
    toast.success(id ? 'Post updated.' : 'Post published.');
    router.push('/admin/blogs');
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
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g. How to plan an MVP"
                  {...field}
                  onChange={(e) => {
                    field.onChange(e);
                    if (!slugTouched) {
                      form.setValue('slug', slugify(e.target.value), {
                        shouldValidate: form.formState.isSubmitted,
                      });
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Slug</FormLabel>
              <div className="flex gap-2">
                <FormControl>
                  <Input
                    placeholder="how-to-plan-an-mvp"
                    {...field}
                    onChange={(e) => {
                      setSlugTouched(true);
                      field.onChange(e.target.value.toLowerCase());
                    }}
                  />
                </FormControl>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    form.setValue('slug', slugify(form.getValues('title')), {
                      shouldValidate: true,
                    })
                  }
                >
                  From title
                </Button>
              </div>
              <FormDescription>
                The post lives at /blogs/{field.value || 'your-slug'}.
                {editing && ' Changing it breaks links that use the old address.'}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categoryOptions.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Author (optional)</FormLabel>
                <FormControl>
                  <Input placeholder="ShafaCode Team" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="excerpt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Excerpt</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="One or two sentences shown on the blog list."
                  className="min-h-24"
                  {...field}
                />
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
          hint="JPG, PNG, WebP, GIF or AVIF, up to 5MB."
        />

        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content (Markdown)</FormLabel>
              <MarkdownField placeholder="Write the post in Markdown..." {...field} />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isFeatured"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start gap-3">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                />
              </FormControl>
              <div className="space-y-1">
                <FormLabel>Feature this post</FormLabel>
                <FormDescription>
                  Shown large at the top of /blogs. Only one post can be featured.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6">
          <Button type="submit" disabled={submitting}>
            {submitting && <Loader2 className="animate-spin" aria-hidden />}
            {editing ? 'Save changes' : 'Publish post'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/admin/blogs')}
            disabled={submitting}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}
