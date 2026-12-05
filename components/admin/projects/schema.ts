import * as z from 'zod';
import { imageUrlField } from '@/components/admin/shared/form-utils';
import { normalizeCategory, TECH_STACK_MAX, TECH_TAG_MAX_LENGTH } from '@/lib/project-meta';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isEmailOrWebUrl = (value: string) => {
  if (!value || EMAIL.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
};

/** Shared by the project form (client) and the create/edit actions (server). */
export const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(150, 'Title must be at most 150 characters'),
  summary: z.string().trim().max(200, 'Summary must be at most 200 characters'),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(10000, 'Description is too long'),
  client: z
    .string()
    .trim()
    .min(2, 'Client name is required')
    .max(120, 'Client name is too long'),
  status: z.enum(['in-progress', 'delivered'], 'Select a valid status'),
  contact: z
    .string()
    .trim()
    .max(300, 'Contact is too long')
    .refine(isEmailOrWebUrl, 'Use an email address or a link starting with https://'),
  coverImage: imageUrlField,
  /** Empty means "work it out from the title". */
  category: z
    .string()
    .trim()
    .refine((v) => v === '' || normalizeCategory(v) !== '', 'Select a valid category'),
  /** Comma separated, e.g. "Next.js, Firebase". */
  techStack: z
    .string()
    .trim()
    .max(240, 'Tech stack is too long')
    .refine(
      (v) => v.split(',').filter((t) => t.trim()).length <= TECH_STACK_MAX,
      `List at most ${TECH_STACK_MAX} technologies`,
    )
    .refine(
      (v) => v.split(',').every((t) => t.trim().length <= TECH_TAG_MAX_LENGTH),
      `Keep each technology under ${TECH_TAG_MAX_LENGTH} characters`,
    ),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const projectStatusLabel: Record<string, string> = {
  'in-progress': 'In progress',
  delivered: 'Delivered',
};
