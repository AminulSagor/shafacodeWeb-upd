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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import createJob from '@/actions/jobs/create-job';
import { updateJob } from '@/actions/jobs/update-job-by-id';
import MarkdownField from '@/components/admin/shared/markdown-field';
import { slugify, type ActionResult } from '@/components/admin/shared/form-utils';
import {
  jobCompensations,
  jobDepartments,
  jobSchema,
  jobTypes,
  type JobFormValues,
} from './schema';

type Props = {
  id?: string;
  /** `type` may be a legacy value outside the list; the form then asks for a valid one. */
  initial?: Partial<Omit<JobFormValues, 'type' | 'compensation'>> & {
    type?: string;
    compensation?: string;
  };
};

export default function JobForm({ id, initial }: Props) {
  const router = useRouter();
  const editing = Boolean(id);
  const [slugTouched, setSlugTouched] = useState(editing);

  const initialType = jobTypes.find((t) => t === initial?.type);
  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: initial?.title ?? '',
      slug: initial?.slug ?? '',
      department: initial?.department ?? 'engineering',
      type: initialType ?? 'Full-time',
      compensation: jobCompensations.find((c) => c === initial?.compensation) ?? 'Not shown',
      location: initial?.location ?? '',
      jobDescription: initial?.jobDescription ?? '',
    },
  });
  const submitting = form.formState.isSubmitting;
  const department = useWatch({ control: form.control, name: 'department' });
  const departmentOptions =
    department && !jobDepartments.some((d) => d.value === department)
      ? [...jobDepartments, { value: department, label: department }]
      : jobDepartments;

  const onSubmit = async (values: JobFormValues) => {
    let result: ActionResult;
    try {
      result = id ? await updateJob(id, values) : await createJob(values);
    } catch {
      result = { success: false, error: 'Network error. Please try again.' };
    }
    if (!result.success) {
      for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
        form.setError(field as keyof JobFormValues, { message }, { shouldFocus: true });
      }
      toast.error(result.error);
      return;
    }
    toast.success(id ? 'Job updated.' : 'Job posted.');
    router.push('/admin/jobs');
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
              <FormLabel>Job title</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g. Senior Frontend Engineer"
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
                    placeholder="senior-frontend-engineer"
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
                The job lives at /careers/{field.value || 'your-slug'}.
                {editing && ' Changing it breaks links that use the old address.'}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-6 md:grid-cols-3">
          <FormField
            control={form.control}
            name="department"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Department</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {departmentOptions.map((d) => (
                      <SelectItem key={d.value} value={d.value}>
                        {d.label}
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
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Job type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {jobTypes.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {initial?.type && !initialType && (
                  <FormDescription>Previously saved as “{initial.type}”.</FormDescription>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="compensation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Compensation</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {jobCompensations.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>
                  Shown next to the job type, so applicants know before they apply.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <Input placeholder="Remote, or Hybrid, Barishal" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="jobDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Job description (Markdown)</FormLabel>
              <MarkdownField
                placeholder={'## The Role\n\n## What you will do\n\n## Requirements'}
                {...field}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6">
          <Button type="submit" disabled={submitting}>
            {submitting && <Loader2 className="animate-spin" aria-hidden />}
            {editing ? 'Save changes' : 'Post job'}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/admin/jobs')}
            disabled={submitting}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}
