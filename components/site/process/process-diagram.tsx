import { processSteps } from '@/content/process';
import { ANCHORS, BOX, CORE, LEG_AMP, LEG_PHASES, NODES, legShape } from './geometry';
import { CoreDisc, Rings, StepCard } from './parts';
import { KineticCoreLoader } from './kinetic-core-loader';

/** The diagram with static curves (server-rendered; also the login panel art). */
export function StaticKineticDiagram() {
  const legs = ANCHORS.map((a, i) => legShape(CORE, a, { t: 0, phase: LEG_PHASES[i], amp: LEG_AMP }));
  return (
    <div className="relative mx-auto h-190 w-310" data-kinetic-static>
      <Rings />
      <svg aria-hidden viewBox={`0 0 ${BOX.w} ${BOX.h}`} className="pointer-events-none absolute inset-0 size-full overflow-visible">
        {legs.map((leg, i) => (
          <g key={i}>
            <path d={leg.glow} fill="var(--action-primary)" fillOpacity="0.16" />
            <path d={leg.line} fill="var(--action-primary)" />
            {leg.suckers.map((s) => (
              <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} fill="var(--action-primary)" />
            ))}
          </g>
        ))}
      </svg>
      <CoreDisc className="absolute top-76 left-131" />
      <ol>
        {processSteps.map((step, i) => (
          <li key={step.title} className="absolute" style={{ left: NODES[i].x, top: NODES[i].y, width: NODES[i].w }}>
            <StepCard step={step} index={i} />
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Process stages. Below 1440px: a plain grid of the six cards. From 1440px
 * (where the 1240px diagram fits):
 * the Kinetic Core diagram, server-rendered with static curves, upgraded to
 * the draggable version when it nears the viewport (pointer devices without
 * reduced motion). The cards are the same ordered list in every mode.
 */
export function ProcessDiagram() {
  const staticDiagram = <StaticKineticDiagram />;

  return (
    <>
      <ol className="grid gap-grid md:grid-cols-2 xl:grid-cols-3 hd:hidden">
        {processSteps.map((step, i) => (
          <li key={step.title}>
            <StepCard step={step} index={i} />
          </li>
        ))}
      </ol>
      <div className="max-hd:hidden">
        <KineticCoreLoader fallback={staticDiagram} />
      </div>
    </>
  );
}
