import { TimezoneOverlap } from './timezone-overlap';

/** "Working on your clock": the live time zone card from the new design. */
const WorkAnywhere = () => {
  return (
    <section className="px-4 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,35rem)] lg:gap-14">
        <div className="text-center lg:text-left">
          <h2 data-reveal className="type-h2">
            Based in Bangladesh, Working <em className="text-brand">On Your Clock</em>
          </h2>
          <p
            data-reveal
            style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
            className="mx-auto mt-6 max-w-xl text-body lg:mx-0"
          >
            Pick your city to see how many working hours we share. Daily standups, same day answers
            on WhatsApp and Slack, and a written update every Friday.
          </p>
        </div>
        <div data-reveal="scale" style={{ '--reveal-delay': '150ms' } as React.CSSProperties}>
          <TimezoneOverlap />
        </div>
      </div>
    </section>
  );
};

export default WorkAnywhere;
