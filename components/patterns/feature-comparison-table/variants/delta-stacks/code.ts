import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const stacks = [
  {
    label: 'Messaging Stack',
    delta: '+31% clarity lift',
    tiers: ['Persona lensing', 'Story composer', 'CTA split testing'],
    owners: ['PMM', 'Brand'],
  },
  {
    label: 'Control Stack',
    delta: 'Risk -42%',
    tiers: ['Role-based guardrails', 'Workflow e-sign', 'Editor watermark'],
    owners: ['IT', 'Security'],
  },
  {
    label: 'Evidence Stack',
    delta: 'Audit prep < 4h',
    tiers: ['Change log', 'Reviewer notes', 'Compliance packet'],
    owners: ['Ops', 'Finance'],
  },
  {
    label: 'Activation Stack',
    delta: '+18 playbooks shipped',
    tiers: ['Enablement feed', 'Partner hub', 'Scorecard export'],
    owners: ['Enablement', 'Partners'],
  },
];

export default function DeltaStacksPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/80 p-8 text-slate-200">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Delta Stacks</p>
        <h2 className="text-3xl font-semibold text-white">Stack-by-stack comparison anchored in measurable deltas</h2>
        <p className="max-w-3xl text-slate-400">Put outcomes next to features so stakeholders see exactly how each package moves the metric they own.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {stacks.map((stack) => (
          <article key={stack.label} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400">{stack.label}</p>
                <h3 className="text-lg font-semibold text-white">{stack.delta}</h3>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{stack.owners.join(' + ')}</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-200">
              {stack.tiers.map((tier) => (
                <li key={tier} className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2">{tier}</li>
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
