import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const tracks = [
  {
    name: 'Foundation',
    focus: 'Baseline collaboration',
    artifacts: ['Shared boards', 'Canvas notes', 'Owner badges'],
    metrics: ['Adoption 86%', 'Avg buy-in 4.6/5'],
  },
  {
    name: 'Assurance',
    focus: 'Risk + compliance',
    artifacts: ['Approval queue', 'Policy diffing', 'Audit timeline'],
    metrics: ['Control depth 92%', 'Findings -37%'],
  },
  {
    name: 'Growth labs',
    focus: 'Experimentation',
    artifacts: ['Test catalog', 'Attribution matrix', 'Launch retro kit'],
    metrics: ['Velocity +22%', 'NPS 64'],
  },
];

const milestones = [
  { label: 'Kickoff', owners: ['RevOps', 'IT'], pulse: 'green' },
  { label: 'Enablement', owners: ['Enablement', 'CS'], pulse: 'amber' },
  { label: 'Scale', owners: ['Product', 'Security'], pulse: 'green' },
  { label: 'Renewal', owners: ['Finance', 'Ops'], pulse: 'purple' },
];

const pulseTone = {
  green: 'bg-emerald-500/20',
  amber: 'bg-amber-400/20',
  purple: 'bg-fuchsia-400/20',
} as const;

export default function AtlasStrataPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-[#05060a] p-8 text-slate-200">
      <header className="flex flex-col gap-3">
        <p className="text-xs uppercase tracking-[0.5em] text-slate-500">Atlas Strata</p>
        <h2 className="text-3xl font-semibold text-white">Stacked comparison that mirrors your rollout tracks</h2>
        <p className="max-w-3xl text-slate-400">Each stratum reads like a playcard: focus, artifacts, and health metrics live together so exec sponsors can see where to lean in.</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        {tracks.map((track) => (
          <article key={track.name} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400">{track.focus}</p>
              <h3 className="text-xl font-semibold text-white">{track.name}</h3>
            </div>
            <div>
              <p className="text-xs text-slate-400">Artifacts in this tier</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-200">
                {track.artifacts.map((artifact) => (
                  <li key={artifact} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    {artifact}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white">
              <p className="text-xs uppercase tracking-widest text-slate-400">Momentum</p>
              <div className="mt-2 grid gap-2 text-base font-semibold">
                {track.metrics.map((metric) => (
                  <span key={metric}>{metric}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Ops timeline</p>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          {milestones.map((milestone) => (
            <div key={milestone.label} className="space-y-2 rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{milestone.label}</span>
                <span className={\`h-2 w-2 rounded-full \${pulseTone[milestone.pulse]}\`} />
              </div>
              <div className="text-sm font-semibold text-white">{milestone.owners[0]}</div>
              <div className="text-xs text-slate-500">+ {milestone.owners[1]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
