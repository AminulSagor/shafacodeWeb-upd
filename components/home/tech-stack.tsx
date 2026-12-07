import {
  Cpu,
  Database,
  Globe,
  MonitorSmartphone,
  Radio,
  Server,
  Settings2,
  type LucideIcon,
} from 'lucide-react';
import { brandIcons, type BrandIcon } from './brand-icons';

/** `brand` is a real logo; `icon` is for things that have no logo (REST, sensors). */
type Tech = { name: string; role: string } & ({ brand: BrandIcon } | { icon: LucideIcon });

type Group = { title: string; icon: LucideIcon; items: Tech[]; cols: string };

const frontend: Group = {
  title: 'Frontend & Mobile',
  icon: MonitorSmartphone,
  cols: 'grid-cols-2',
  items: [
    { name: 'React', role: 'Frontend', brand: 'react' },
    { name: 'Next.js', role: 'Frontend', brand: 'nextjs' },
    { name: 'TypeScript', role: 'Language', brand: 'typescript' },
    { name: 'Flutter', role: 'Mobile', brand: 'flutter' },
  ],
};
const web: Group = {
  title: 'Web Platforms',
  icon: Globe,
  cols: 'grid-cols-1',
  items: [{ name: 'WordPress', role: 'CMS', brand: 'wordpress' }],
};
const backend: Group = {
  title: 'Backend & Infrastructure',
  icon: Server,
  cols: 'grid-cols-2',
  items: [
    { name: 'Node.js', role: 'Backend', brand: 'nodejs' },
    { name: 'Laravel', role: 'Backend', brand: 'laravel' },
    { name: 'REST API', role: 'Integration', icon: Settings2 },
    { name: 'Firebase', role: 'Backend service', brand: 'firebase' },
  ],
};
const databases: Group = {
  title: 'Databases',
  icon: Database,
  cols: 'grid-cols-2',
  items: [
    { name: 'MongoDB', role: 'NoSQL', brand: 'mongodb' },
    { name: 'PostgreSQL', role: 'SQL', brand: 'postgresql' },
  ],
};
const hardware: Group = {
  title: 'Hardware & IoT Ecosystem',
  icon: Cpu,
  cols: 'grid-cols-2 sm:grid-cols-4',
  items: [
    { name: 'ESP32', role: 'Microcontroller', brand: 'espressif' },
    { name: 'Raspberry Pi', role: 'Edge computer', brand: 'raspberrypi' },
    { name: 'MQTT', role: 'Messaging', brand: 'mqtt' },
    { name: 'Sensor Integration', role: 'Sensors', icon: Radio },
  ],
};

/**
 * One technology: monochrome mark, name and role on a hairline grid. On hover
 * the cell lights up, the mark lifts, and a glow follows the pointer.
 */
const Tile = ({ tech }: { tech: Tech }) => (
  <li
    data-spotlight
    className="group relative -mt-px -ml-px flex flex-col gap-4 border-t border-l border-white/10 px-5 py-6 transition-colors duration-300 hover:bg-white/4 md:px-6"
  >
    <span className="grid size-10 place-items-center text-white transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-110">
      {'brand' in tech ? (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-8">
          <path d={brandIcons[tech.brand]} />
        </svg>
      ) : (
        <tech.icon aria-hidden strokeWidth={1.5} className="size-8" />
      )}
    </span>
    <span className="flex flex-col gap-1">
      <span className="font-heading text-base font-medium text-white">{tech.name}</span>
      <span className="text-[11px] uppercase tracking-widest text-body/70">{tech.role}</span>
    </span>
  </li>
);

/** Category heading row, then its tiles. `divided` draws a line above it. */
const GroupBlock = ({ group, divided }: { group: Group; divided?: boolean }) => (
  <div className={divided ? 'border-t border-white/10' : undefined}>
    <h3 className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5 text-xs font-medium uppercase tracking-widest text-body md:px-6">
      <group.icon className="size-3.5 text-brand" aria-hidden />
      {group.title}
      <span className="ml-auto tabular-nums text-body/50">
        {String(group.items.length).padStart(2, '0')}
      </span>
    </h3>
    <ul className={`grid overflow-hidden ${group.cols}`}>
      {group.items.map((t) => (
        <Tile key={t.name} tech={t} />
      ))}
    </ul>
  </div>
);

const panel = 'overflow-hidden rounded-2xl border border-white/10 bg-panel';

const TechStack = () => {
  return (
    <section id="technologies" className="scroll-mt-20 px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 data-reveal className="type-h2">
          <em className="text-brand">Technologies</em> We Work With
        </h2>
        <p
          data-reveal
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          className="mx-auto mt-5 max-w-xl text-body"
        >
          We choose technologies based on your product goals, performance needs, budget, and long
          term scalability.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2">
        <div data-reveal className={panel}>
          <GroupBlock group={frontend} />
          <GroupBlock group={web} divided />
        </div>
        <div data-reveal style={{ '--reveal-delay': '90ms' } as React.CSSProperties} className={panel}>
          <GroupBlock group={backend} />
          <GroupBlock group={databases} divided />
        </div>
        <div
          data-reveal
          style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
          className={`${panel} md:col-span-2`}
        >
          <GroupBlock group={hardware} />
        </div>
      </div>
    </section>
  );
};

export default TechStack;
