import {
  Cpu,
  Globe,
  MonitorSmartphone,
  Radio,
  Server,
  Settings2,
  type LucideIcon,
} from 'lucide-react';
import { brandIcons, type BrandIcon } from './brand-icons';

/** `brand` is a real logo; `icon` is for things that have no logo (REST, sensors). */
type Tech = { name: string } & ({ brand: BrandIcon } | { icon: LucideIcon });

const group =
  'rounded-2xl border border-white/10 bg-black/20 p-4 transition-colors duration-300 hover:border-white/20';
const groupTitle =
  'flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-body';
const mark =
  'size-6 text-white transition-transform duration-500 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6';

const TechTile = ({ tech, i }: { tech: Tech; i: number }) => (
  <li
    data-reveal="scale"
    style={{ '--reveal-delay': `${i * 60}ms` } as React.CSSProperties}
    className="group flex min-h-24 flex-col justify-between rounded-xl border border-brand/30 bg-gradient-to-b from-[#8cb82e] to-[#3b5212] p-4 transition-[box-shadow,translate,filter] duration-300 hover:shadow-brand-soft hover:brightness-110 motion-safe:hover:-translate-y-1"
  >
    {'brand' in tech ? (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={mark}>
        <path d={brandIcons[tech.brand]} />
      </svg>
    ) : (
      <tech.icon aria-hidden className={mark} />
    )}
    <span className="mt-4 text-xs tracking-wide text-white">{tech.name}</span>
  </li>
);

const TechGrid = ({ items, cols }: { items: Tech[]; cols: string }) => (
  <ul className={`mt-4 grid gap-3 ${cols}`}>
    {items.map((t, i) => (
      <TechTile key={t.name} tech={t} i={i} />
    ))}
  </ul>
);

const frontend: Tech[] = [
  { name: 'React', brand: 'react' },
  { name: 'Next.js', brand: 'nextjs' },
  { name: 'TypeScript', brand: 'typescript' },
  { name: 'Flutter', brand: 'flutter' },
];
const web: Tech[] = [{ name: 'WordPress', brand: 'wordpress' }];
const backend: Tech[] = [
  { name: 'Node.js', brand: 'nodejs' },
  { name: 'Laravel', brand: 'laravel' },
  { name: 'REST API', icon: Settings2 },
  { name: 'Firebase', brand: 'firebase' },
];
const databases: Tech[] = [
  { name: 'MongoDB', brand: 'mongodb' },
  { name: 'PostgreSQL', brand: 'postgresql' },
];
const hardware: Tech[] = [
  { name: 'ESP32', brand: 'espressif' },
  { name: 'Raspberry Pi', brand: 'raspberrypi' },
  { name: 'MQTT', brand: 'mqtt' },
  { name: 'Sensor Integration', icon: Radio },
];

const TechStack = () => {
  return (
    <section id="technologies" className="scroll-mt-20 px-4 py-16 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span
          data-reveal="scale"
          className="inline-flex items-center gap-2 rounded-full border border-brand/40 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-brand"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          Engineering Ecosystem
        </span>
        <h2 data-reveal className="mt-5 type-h2">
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

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
        <div className={group}>
          <h3 className={groupTitle}>
            <MonitorSmartphone className="h-3.5 w-3.5 text-brand" aria-hidden />
            Frontend &amp; Mobile
          </h3>
          <TechGrid items={frontend} cols="grid-cols-2" />
          <h3 className={`${groupTitle} mt-8`}>
            <Globe className="h-3.5 w-3.5 text-brand" aria-hidden />
            Web Platforms
          </h3>
          <TechGrid items={web} cols="grid-cols-1" />
        </div>

        <div className={group}>
          <h3 className={groupTitle}>
            <Server className="h-3.5 w-3.5 text-brand" aria-hidden />
            Backend &amp; Infrastructure
          </h3>
          <TechGrid items={backend} cols="grid-cols-2" />
          <h3 className="mt-8 border-t border-white/10 pt-4 text-xs text-body">Databases</h3>
          <TechGrid items={databases} cols="grid-cols-2" />
        </div>

        <div className={`${group} md:col-span-2`}>
          <h3 className={groupTitle}>
            <Cpu className="h-3.5 w-3.5 text-brand" aria-hidden />
            Hardware &amp; IoT Ecosystem
          </h3>
          <TechGrid items={hardware} cols="grid-cols-2 sm:grid-cols-4" />
        </div>
      </div>
    </section>
  );
};

export default TechStack;
