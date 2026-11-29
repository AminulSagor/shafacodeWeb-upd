import type { CSSProperties } from "react";
import PageHero from "@/components/shared/page-hero";
import CountUp from "./count-up";

const PortfolioHero = ({
  delivered,
  onprogress,
}: {
  delivered: number;
  onprogress: number;
}) => {
  const stats = [
    { value: String(delivered), label: "Completed Projects", accent: true },
    { value: String(onprogress), label: "Ongoing Projects" },
    { value: "3+", label: "Years Experience" },
    { value: "99%", label: "Client Satisfaction", accent: true },
  ];

  return (
    <>
      <PageHero
        className="pb-0"
        title={
          <>
            Our Work in <span className="text-brand">Design,</span>{" "}
            <span className="text-brand">Development</span>, and Digital
            Products
          </>
        }
        description="Explore selected projects we have designed and developed across web applications, mobile apps, dashboards, automation systems, UI/UX, and backend platforms."
      />
      <div className="px-4 pt-12 sm:px-6 lg:pt-16">
        <dl
          data-reveal="scale"
          className="relative mx-auto grid max-w-280 grid-cols-2 gap-y-6 overflow-hidden rounded-xl border border-white/5 bg-surface/60 p-4 backdrop-blur-md sm:p-8 lg:grid-cols-4"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand/5 via-transparent to-brand/5"
          />
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ "--reveal-delay": `${120 + i * 90}ms` } as CSSProperties}
              className="relative flex flex-col-reverse items-center justify-end gap-2 px-2 py-4 text-center lg:border-r lg:border-white/5 lg:last:border-r-0"
            >
              <dt className="text-xs font-medium tracking-wider text-body uppercase sm:text-sm">
                {s.label}
              </dt>
              <dd
                className={`font-heading text-4xl font-bold tracking-tight sm:text-5xl ${s.accent ? "text-brand" : "text-white"}`}
              >
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
};

export default PortfolioHero;
