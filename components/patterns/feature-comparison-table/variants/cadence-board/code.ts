import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const phases = [
  {
    name: 'Orientation',
    cadence: 'Week 1',
    notes: 'Workspace templates live, key playbooks linked.',
    tasks: ['Invite reviewers', 'Pin KPIs', 'Mark launch owner'],
  },
  {
    name: 'Validation',
    cadence: 'Week 2-3',
    notes: 'Feature comparison tables align with legal + ops approvals.',
    tasks: ['Scenario QA', 'Attach risk notes', 'Schedule dry run'],
  },
  {
    name: 'Amplify',
    cadence: 'Week 4+',
    notes: 'Per-feature stories routed to enablement + marketing desks.',
    tasks: ['Publish sharepack', 'Sync partner desk', 'Record recap'],
  },
];

const columns = [
  { label: 'Included automations', tiers: ['Launch kits', 'Program cadences', 'Persona nudges'] },
  { label: 'Required reviewers', tiers: ['Ops + CS', 'Security + Legal', 'Exec sponsor'] },
  { label: 'Proof artifacts', tiers: ['Lightweight sheet', 'Audit-ready log', 'Narrative binder'] },
];

export default function CadenceBoardPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/70 p-8 text-slate-200">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Cadence Board</p>
          <h2 className="text-3xl font-semibold text-white">Timeline-native comparison for launch programs</h2>
          <p className="mt-2 max-w-2xl text-slate-400">Show teams how each tier behaves over the onboarding arc: cadence, automations, reviewers, and proof artifacts all land in one glance.</p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-3 text-xs text-slate-300">
          Updated 2h ago • Owned by GTM Ops
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {phases.map((phase) => (
          <article key={phase.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs uppercase tracking-widest text-slate-400">{phase.cadence}</div>
            <h3 className="text-lg font-semibold text-white">{phase.name}</h3>
            <p className="mt-2 text-sm text-slate-400">{phase.notes}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {phase.tasks.map((task) => (
                <li key={task} className="flex items-center gap-2 text-slate-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {task}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((column) => (
          <article key={column.label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs uppercase tracking-widest text-slate-400">{column.label}</p>
            <ul className="mt-3 space-y-3 text-sm text-white">
              {column.tiers.map((entry) => (
                <li key={entry} className="rounded-xl border border-white/10 px-3 py-2 text-slate-200">{entry}</li>
              ))}
            </ul>
          </article>
        ))}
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
