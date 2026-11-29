import Image from 'next/image';
import capitalizeWords from '@/helper/capitalized-words';

const steps = [
  { title: 'Application Review', text: 'We read every application and reply within a few working days.' },
  { title: 'Short Interview', text: 'A brief conversation about your goals and past work.' },
  { title: 'Task or Skill Test', text: 'A practical, scoped assessment of your skills.' },
  { title: 'Final Selection', text: 'Meet the team lead and receive an offer.' },
];

type Props = { type: string; location: string; department: string };

/** Apply page sidebar (Figma 1:3722): role highlights and the process. */
const ApplySidebar = ({ type, location, department }: Props) => {
  const dept = capitalizeWords(department);
  const highlights = [
    type && {
      icon: '/careers/hl-type.svg',
      w: 16.667,
      h: 17.833,
      title: `${type} Position`,
      text: dept ? `${dept} team` : 'ShafaCode team',
    },
    location && {
      icon: '/careers/hl-location.svg',
      w: 13.333,
      h: 18.667,
      title: location,
      text: /remote/i.test(location) ? 'Work from anywhere' : 'Work location',
    },
  ].filter(Boolean) as { icon: string; w: number; h: number; title: string; text: string }[];

  return (
    <aside className="flex flex-col gap-8 lg:sticky lg:top-28">
      {highlights.length > 0 && (
        <div
          data-reveal="right"
          className="flex flex-col gap-4 rounded-xl border border-white/5 bg-black/30 p-6 backdrop-blur-md"
        >
          <h2 className="flex items-center gap-3 font-sans text-lg font-bold leading-7">
            <Image src="/careers/info.svg" alt="" width={16.667} height={16.667} />
            Role Highlights
          </h2>
          <ul className="flex flex-col gap-4">
            {highlights.map((h) => (
              <li key={h.icon} className="flex gap-3">
                <span className="grid w-4.5 shrink-0 place-items-center self-start pt-0.5">
                  <Image src={h.icon} alt="" width={h.w} height={h.h} />
                </span>
                <div>
                  <p className="text-base font-medium leading-6 text-white">{h.title}</p>
                  <p className="text-sm font-medium tracking-wide text-body">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        data-reveal="right"
        style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
        className="flex flex-col gap-4 rounded-xl border border-white/5 bg-black/30 p-6 backdrop-blur-md"
      >
        <h2 className="font-sans text-lg font-bold leading-7">The Process</h2>
        <ol className="flex flex-col gap-6 border-l border-white/10 pl-6">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col gap-1">
              <span
                aria-hidden
                className={`absolute -left-7.5 top-1 size-2.5 rounded-full ring-4 ring-surface ${
                  i === 0 ? 'bg-brand motion-safe:animate-glow-pulse' : 'bg-white/15'
                }`}
              />
              <p className={`text-base font-medium leading-6 ${i === 0 ? 'text-white' : 'text-body'}`}>
                {i + 1}. {s.title}
              </p>
              <p className={`text-sm font-medium leading-snug tracking-wide ${i === 0 ? 'text-body' : 'text-body/60'}`}>
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
};

export default ApplySidebar;
