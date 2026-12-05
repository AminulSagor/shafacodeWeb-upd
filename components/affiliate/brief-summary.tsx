import { ChevronDown } from 'lucide-react';

/** Written summary of the explainer video, collapsed by default. */
const BriefSummary = () => {
  return (
    <details
      data-reveal
      className="group rounded-xl border border-white/5 bg-panel/60 backdrop-blur-sm open:border-brand/20"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-4 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:px-6 [&::-webkit-details-marker]:hidden">
        <h2 className="text-lg font-medium leading-tight">Read the video summary</h2>
        <ChevronDown
          className="size-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="flex flex-col gap-4 px-4 pb-6 text-base leading-7 text-body sm:px-6">
        <p>
          Assalamualaikum everyone, and welcome to ShafaCode. This program is
          designed for anyone who wants to earn by simply connecting clients with
          us. If you refer a client and that client gives us a project, we will
          share 4% to 6% of the total project budget with you as a token of
          appreciation.
        </p>
        <p>
          For example, if a client pays us 2,00,000 BDT for a project, you will
          receive 8,000 to 12,000 BDT as a thank-you reward for referring that
          client.
        </p>
        <p>
          How will we know that you referred the client? If the client mentions
          your name when contacting us, or if you notify us beforehand, we will
          record the referral under your name. You can reach us through our
          website, social media pages like Facebook and LinkedIn, or WhatsApp. As
          long as the referral is genuine, we will make sure your contribution is
          recognized.
        </p>
        <p className="text-white">
          You connect the client, we complete the project, you get your share.
        </p>
        <p>
          We will always reach out to you and provide your reward once the project
          begins. At ShafaCode, we currently offer App Development, Web
          Development, and IoT Solutions. Thank you for supporting ShafaCode.
        </p>
      </div>
    </details>
  );
};

export default BriefSummary;
