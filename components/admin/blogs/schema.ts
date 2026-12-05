import * as z from 'zod';
import { imageUrlField, slugField } from '@/components/admin/shared/form-utils';

export const blogCategories = [
  { value: 'tech', label: 'Tech' },
  { value: 'design', label: 'Design' },
  { value: 'business', label: 'Business' },
  { value: 'lifestyle', label: 'Lifestyle' },
] as const;

/** Shared by the blog form (client) and the create/update actions (server). */
export const blogSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title must be at most 200 characters'),
  slug: slugField,
  category: z.string().trim().min(1, 'Category is required').max(60),
  excerpt: z
    .string()
    .trim()
    .min(10, 'Excerpt must be at least 10 characters')
    .max(400, 'Excerpt must be at most 400 characters'),
  content: z
    .string()
    .trim()
    .min(20, 'Content must be at least 20 characters')
    .max(100000, 'Content is too long'),
  author: z.string().trim().max(80, 'Author name is too long'),
  isFeatured: z.boolean(),
  coverImage: imageUrlField,
});

export type BlogFormValues = z.infer<typeof blogSchema>;
