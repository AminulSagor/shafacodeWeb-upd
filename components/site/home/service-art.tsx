import type { ServiceSlug } from '@/content/services';

/**
 * On-brand product sketches for the services hover preview: dark surfaces,
 * lime accents, one per service. Decorative SVG (the row text says it all).
 */

const R = ({ x, y, w, h, r = 3, c = 'fill-surface-3' }: { x: number; y: number; w: number; h: number; r?: number; c?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} className={c} />
);

/** Window chrome with three dots; children draw inside. */
function Window({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} className="fill-surface-2 stroke-line" strokeWidth={1} />
      <path d={`M${x} ${y + 18}h${w}`} className="stroke-line" strokeWidth={1} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 11 + i * 9} cy={y + 9} r={2.5} className={i === 0 ? 'fill-action-primary' : 'fill-surface-3'} />
      ))}
      {children}
    </g>
  );
}

function Terminal() {
  const lines: [number, number, string][] = [
    [26, 70, 'fill-action-primary'],
    [40, 120, 'fill-fg-subtle'],
    [40, 90, 'fill-surface-3'],
    [54, 150, 'fill-fg-subtle'],
    [54, 60, 'fill-action-primary'],
    [26, 100, 'fill-surface-3'],
    [40, 130, 'fill-fg-subtle'],
  ];
  return (
    <Window x={28} y={30} w={264} h={180}>
      {lines.map(([indent, w, c], i) => (
        <R key={i} x={28 + indent} y={62 + i * 17} w={w} h={6} c={c} />
      ))}
      <text x={42} y={68} className="fill-action-primary font-mono text-xs">›</text>
      <R x={54} y={186} w={8} h={12} r={1} c="fill-action-primary" />
    </Window>
  );
}

function WebApp() {
  return (
    <Window x={20} y={26} w={280} h={188}>
      <R x={20} y={44} w={62} h={170} r={0} c="fill-surface-1" />
      {[0, 1, 2, 3, 4].map((i) => (
        <R key={i} x={30} y={58 + i * 20} w={i === 1 ? 44 : 36} h={7} c={i === 1 ? 'fill-action-primary' : 'fill-surface-3'} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <R x={94 + i * 66} y={56} w={58} h={40} r={5} c="fill-surface-1" />
          <R x={102 + i * 66} y={66} w={26} h={5} c="fill-fg-subtle" />
          <R x={102 + i * 66} y={78} w={36} h={9} c={i === 0 ? 'fill-action-primary' : 'fill-fg'} />
        </g>
      ))}
      <R x={94} y={106} w={190} h={96} r={5} c="fill-surface-1" />
      <path d="M104 186 L128 168 L150 176 L176 146 L200 156 L226 128 L252 138 L274 118" fill="none" className="stroke-action-primary" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M104 186 L128 168 L150 176 L176 146 L200 156 L226 128 L252 138 L274 118 V196 H104 Z" className="fill-action-primary" opacity={0.12} />
    </Window>
  );
}

function Phone({ x, y, accent }: { x: number; y: number; accent: number }) {
  return (
    <g>
      <rect x={x} y={y} width={92} height={180} rx={16} className="fill-surface-2 stroke-line" strokeWidth={1.5} />
      <R x={x + 34} y={y + 8} w={24} h={5} r={2.5} c="fill-surface-3" />
      <R x={x + 10} y={y + 24} w={72} h={44} r={8} c={accent === 0 ? 'fill-action-primary' : 'fill-surface-3'} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={x + 20} cy={y + 86 + i * 24} r={7} className={i === accent ? 'fill-action-primary' : 'fill-surface-3'} />
          <R x={x + 32} y={y + 81 + i * 24} w={44} h={5} c="fill-fg-subtle" />
          <R x={x + 32} y={y + 90 + i * 24} w={28} h={4} c="fill-surface-3" />
        </g>
      ))}
      <R x={x + 10} y={y + 156} w={72} h={14} r={7} c="fill-action-primary" />
    </g>
  );
}

function Mobile() {
  return (
    <g>
      <g transform="rotate(-6 110 120)">
        <Phone x={64} y={30} accent={1} />
      </g>
      <g transform="rotate(5 210 120)">
        <Phone x={164} y={30} accent={0} />
      </g>
    </g>
  );
}

function Saas() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={24 + i * 94}
            y={i === 1 ? 30 : 46}
            width={84}
            height={i === 1 ? 180 : 164}
            rx={10}
            className={i === 1 ? 'fill-surface-2 stroke-action-primary' : 'fill-surface-2 stroke-line'}
            strokeWidth={i === 1 ? 1.5 : 1}
          />
          <R x={36 + i * 94} y={(i === 1 ? 30 : 46) + 16} w={34} h={6} c="fill-fg-subtle" />
          <R x={36 + i * 94} y={(i === 1 ? 30 : 46) + 32} w={46} h={14} c={i === 1 ? 'fill-action-primary' : 'fill-fg'} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <circle cx={40 + i * 94} cy={(i === 1 ? 30 : 46) + 66 + k * 18} r={3.5} className={i === 1 ? 'fill-action-primary' : 'fill-surface-3'} />
              <R x={50 + i * 94} y={(i === 1 ? 30 : 46) + 63 + k * 18} w={40 - k * 4} h={5} c="fill-surface-3" />
            </g>
          ))}
          <R x={36 + i * 94} y={(i === 1 ? 210 : 210) - 30} w={60} h={16} r={8} c={i === 1 ? 'fill-action-primary' : 'fill-surface-3'} />
        </g>
      ))}
    </g>
  );
}

function UiUx() {
  const boxes = [
    { x: 26, y: 40 },
    { x: 124, y: 40 },
    { x: 222, y: 40 },
    { x: 124, y: 140 },
  ];
  return (
    <g>
      <path d="M98 74 H124 M196 74 H222 M160 108 V140" className="stroke-action-primary" strokeWidth={1.5} strokeDasharray="4 4" fill="none" />
      {boxes.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={72} height={68} rx={8} className={i === 1 ? 'fill-surface-2 stroke-action-primary' : 'fill-surface-2 stroke-line'} strokeWidth={1.5} />
          <R x={b.x + 9} y={b.y + 10} w={54} h={20} r={4} c={i === 1 ? 'fill-action-primary' : 'fill-surface-3'} />
          <R x={b.x + 9} y={b.y + 38} w={40} h={5} c="fill-fg-subtle" />
          <R x={b.x + 9} y={b.y + 50} w={28} h={5} c="fill-surface-3" />
        </g>
      ))}
      <path d="M212 188 l14 -14 l6 6 l-14 14 z" className="fill-action-primary" />
      <circle cx={244} cy={168} r={12} className="fill-none stroke-fg-subtle" strokeWidth={1.5} strokeDasharray="3 3" />
    </g>
  );
}

function Cms() {
  return (
    <Window x={24} y={24} w={272} h={192}>
      <R x={36} y={52} w={248} h={20} r={4} c="fill-surface-1" />
      {[0, 1, 2, 3].map((i) => (
        <R key={i} x={46 + i * 30} y={59} w={20} h={6} c={i === 0 ? 'fill-action-primary' : 'fill-surface-3'} />
      ))}
      <R x={36} y={82} w={248} h={56} r={6} c="fill-surface-3" />
      <R x={50} y={96} w={110} h={10} c="fill-fg" />
      <R x={50} y={114} w={70} h={10} r={5} c="fill-action-primary" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <R x={36 + i * 84} y={148} w={76} h={54} r={6} c="fill-surface-1" />
          <R x={44 + i * 84} y={158} w={60} h={22} r={4} c="fill-surface-3" />
          <R x={44 + i * 84} y={188} w={44} h={5} c="fill-fg-subtle" />
        </g>
      ))}
      <rect x={34} y={80} width={252} height={60} rx={7} fill="none" className="stroke-action-primary" strokeWidth={1.5} strokeDasharray="5 4" />
    </Window>
  );
}

function Iot() {
  const pins = [0, 1, 2, 3, 4];
  return (
    <g>
      {[
        [60, 54],
        [260, 54],
        [60, 186],
        [260, 186],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <path d={`M160 120 L${cx} ${cy}`} className="stroke-line" strokeWidth={1.5} strokeDasharray="3 5" />
          <circle cx={cx} cy={cy} r={14} className="fill-surface-2 stroke-line" strokeWidth={1} />
          <circle cx={cx} cy={cy} r={5} className={i % 2 ? 'fill-fg-subtle' : 'fill-action-primary'} />
        </g>
      ))}
      <rect x={116} y={76} width={88} height={88} rx={10} className="fill-surface-2 stroke-action-primary" strokeWidth={1.5} />
      {pins.map((i) => (
        <g key={i}>
          <R x={124 + i * 16} y={68} w={6} h={8} r={1} c="fill-fg-subtle" />
          <R x={124 + i * 16} y={164} w={6} h={8} r={1} c="fill-fg-subtle" />
          <R x={108} y={84 + i * 16} w={8} h={6} r={1} c="fill-fg-subtle" />
          <R x={204} y={84 + i * 16} w={8} h={6} r={1} c="fill-fg-subtle" />
        </g>
      ))}
      <rect x={132} y={92} width={56} height={56} rx={6} className="fill-surface-3" />
      <path d="M138 126 h8 l5 -14 l7 26 l6 -18 l4 6 h14" fill="none" className="stroke-action-primary" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

const ART: Record<ServiceSlug, () => React.ReactNode> = {
  'custom-software-development': Terminal,
  'web-application-development': WebApp,
  'mobile-app-development': Mobile,
  'saas-development': Saas,
  'ui-ux-design': UiUx,
  'wordpress-development': Cms,
  'iot-embedded-systems': Iot,
};

export function ServiceArt({ slug }: { slug: ServiceSlug }) {
  const Art = ART[slug];
  return (
    <svg viewBox="0 0 320 240" aria-hidden className="size-full bg-surface-1">
      <defs>
        <radialGradient id={`glow-${slug}`} cx="0.8" cy="0.1" r="0.9">
          <stop offset="0" stopColor="var(--action-primary)" stopOpacity={0.22} />
          <stop offset="1" stopColor="var(--action-primary)" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={320} height={240} fill={`url(#glow-${slug})`} />
      <Art />
    </svg>
  );
}
