import * as z from 'zod';
import { jobCompensations } from '@/lib/job-meta';
import { slugField } from '@/components/admin/shared/form-utils';

export const jobDepartments = [
  { value: 'engineering', label: 'Engineering' },
  { value: 'design', label: 'Design' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'sales', label: 'Sales' },
  { value: 'operations', label: 'Operations' },
] as const;

export const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'] as const;

/** Shown beside the job type on the careers pages; the first one shows nothing. */
export { jobCompensations };

/** Shared by the job form (client) and the create/update actions (server). */
export const jobSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Title is required')
    .max(120, 'Title must be at most 120 characters'),
  slug: slugField,
  department: z.string().trim().min(1, 'Department is required').max(60),
  type: z.enum(jobTypes, 'Select a job type'),
  compensation: z.enum(jobCompensations, 'Select an option'),
  location: z
    .string()
    .trim()
    .min(2, 'Location is required')
    .max(120, 'Location must be at most 120 characters'),
  jobDescription: z
    .string()
    .trim()
    .min(20, 'Job description must be at least 20 characters')
    .max(50000, 'Job description is too long'),
});

export type JobFormValues = z.infer<typeof jobSchema>;

export const departmentLabel = (value: string) =>
  jobDepartments.find((d) => d.value === value)?.label ??
  value.charAt(0).toUpperCase() + value.slice(1);
