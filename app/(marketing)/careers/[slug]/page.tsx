import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getJobBySlug } from '@/actions/jobs/get-job-by-slug';
import JobHero from '@/components/careers/job-hero';
import JobDescription from '@/components/careers/job-description';
import JobSidebar from '@/components/careers/job-sidebar';

const getJob = cache(getJobBySlug);

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) return { title: 'Job not found' };
  return {
    title: `${job.title} | Careers`,
    description: `${job.title} at ShafaCode: ${[job.type, job.location].filter(Boolean).join(', ')}. Apply online.`,
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

const JobDetailsPage = async ({ params }: Params) => {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) notFound();

  const applyHref = `/careers/${job.slug}/apply`;

  return (
    <main>
      <JobHero
        title={job.title}
        department={job.department}
        type={job.type}
        compensation={job.compensation}
        location={job.location}
        applyHref={applyHref}
      />
      <div className="px-4 pb-24 pt-10 sm:px-8 sm:pb-30 sm:pt-14 lg:px-20">
        <div className="mx-auto grid max-w-280 gap-6 lg:grid-cols-12">
          <article
            data-reveal
            className="rounded-xl bg-panel/50 p-6 backdrop-blur-md sm:p-10 lg:col-span-8"
          >
            {job.jobDescription.trim() ? (
              <JobDescription markdown={job.jobDescription} />
            ) : (
              <p className="text-lg text-body">
                Full details for this role are coming soon. Apply now and we
                will share more in the first conversation.
              </p>
            )}
          </article>
          <div className="lg:col-span-4">
            <JobSidebar applyHref={applyHref} department={job.department} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default JobDetailsPage;
