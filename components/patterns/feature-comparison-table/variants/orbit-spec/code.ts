import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const specs = [
  {
    pillar: 'Signals + KPI backing',
    description: 'Every card keeps score deltas and proof assets next to the comparable feature.',
    evidence: ['Inline KPI badges', 'Attribution API', 'Executive digest'],
    coverage: ['Core', 'Scale'] ,
  },
  {
    pillar: 'Security posture',
    description: 'Field-level access rules, regional storage, and auto-expiring reviewer tokens.',
    evidence: ['SAML/SCIM', 'Bring-your-own key', 'Audit attachments'],
    coverage: ['Scale', 'Enterprise'],
  },
  {
    pillar: 'Workflow autonomy',
    description: 'Delegated approvals, checklist reuse, and live dependency maps keep launches moving.',
    evidence: ['Automation recipes', 'Dependency board', 'Team-specific themes'],
    coverage: ['Core', 'Scale', 'Enterprise'],
  },
];

const coverageTone = {
  Core: 'bg-emerald-500/10 text-emerald-300',
  Scale: 'bg-sky-500/10 text-sky-300',
  Enterprise: 'bg-fuchsia-500/10 text-fuchsia-300',
} as const;

export default function OrbitSpecPreview() {
  return (
    <section className="space-y-5 rounded-3xl border border-white/10 bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-950 p-8 text-slate-200">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Orbit Spec</p>
        <h2 className="text-3xl font-semibold text-white">Proof panels that orbit each comparison</h2>
        <p className="max-w-2xl text-slate-400">Use pillars to show how each tier backs claims with logging, workflow, and security depth. Chips expose exactly which package unlocks which pillar.</p>
      </header>

      <div className="space-y-4">
        {specs.map((spec) => (
          <article key={spec.pillar} className="rounded-3xl border border-white/10 bg-black/20 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">{spec.pillar}</p>
                <h3 className="text-xl font-semibold text-white">{spec.description}</h3>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {spec.coverage.map((level) => (
                  <span key={level} className={\`rounded-full px-3 py-1 font-medium \${coverageTone[level]}\`}>
                    {level}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {spec.evidence.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100">
                  {item}
                </div>
              ))}
            </div>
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
