import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getJobBySlug } from '@/actions/jobs/get-job-by-slug';
import ApplyForm from '@/components/careers/apply-form';
import ApplySidebar from '@/components/careers/apply-sidebar';
import JobHero from '@/components/careers/job-hero';

const getJob = cache(getJobBySlug);

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) return { title: 'Job not found' };
  return {
    title: `Apply: ${job.title} | Careers`,
    description: `Apply for the ${job.title} role at ShafaCode.`,
    robots: { index: false },
  };
}

const JobApplyPage = async ({ params }: Params) => {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job) notFound();

  return (
    <main>
      <JobHero
        title={job.title}
        department={job.department}
        type={job.type}
        compensation={job.compensation}
        location={job.location}
        applyHref="#application-form"
      />
      <div className="px-4 pb-24 pt-10 sm:px-8 sm:pb-30 sm:pt-14 lg:px-20">
        <div className="mx-auto grid max-w-280 gap-6 lg:grid-cols-12">
          <section
            id="application-form"
            aria-label={`Application for ${job.title}`}
            data-reveal
            className="scroll-mt-28 lg:col-span-8"
          >
            <ApplyForm slug={job.slug} jobTitle={job.title} />
          </section>
          <div className="lg:col-span-4">
            <ApplySidebar type={job.type} location={job.location} department={job.department} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default JobApplyPage;
