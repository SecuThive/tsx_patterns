import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const modules = [
  {
    name: 'Launch orchestration',
    description: 'Campaign gating, dependency calls, and timeline math.',
    coverage: { agile: 92, regulated: 74, agency: 86 },
    signal: '+18% less checklist debt',
  },
  {
    name: 'Insights surface',
    description: 'Feature impact map with KPI deltas and customer panels.',
    coverage: { agile: 84, regulated: 78, agency: 90 },
    signal: 'Auto-memo exports',
  },
  {
    name: 'Proof operations',
    description: 'Evidence locker, redacted packets, and compliance reviewer mode.',
    coverage: { agile: 65, regulated: 96, agency: 82 },
    signal: '1-click audit share',
  },
  {
    name: 'Partner activation',
    description: 'Partner-ready briefs, sandbox routing, and enablement hub.',
    coverage: { agile: 70, regulated: 61, agency: 94 },
    signal: 'BETA: co-sell API',
  },
];

const lanes: { key: keyof typeof modules[number]['coverage']; label: string; tone: string }[] = [
  { key: 'agile', label: 'Agile SaaS', tone: 'bg-emerald-500/10 text-emerald-400' },
  { key: 'regulated', label: 'Regulated', tone: 'bg-cyan-500/10 text-cyan-400' },
  { key: 'agency', label: 'Agency/Partner', tone: 'bg-amber-500/10 text-amber-400' },
];

export default function ForgeSpreadPreview() {
  return (
    <section className="space-y-7 rounded-3xl border border-white/10 bg-slate-950/60 p-8 text-slate-200">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-amber-300/70">Forge Spread</p>
          <h2 className="text-2xl font-semibold text-white">Benchmark each module against the buying lane</h2>
          <p className="mt-2 max-w-3xl text-slate-400">Coverage bands keep PMM, legal, and partner teams aligned on where the experience is deep, shallow, or waiting on a beta.</p>
        </div>
        <div className="flex gap-2 text-xs text-slate-400">
          <span className="rounded-full border border-white/10 px-3 py-1">Last tune: 7h</span>
          <span className="rounded-full border border-white/10 px-3 py-1">Owner: GTM Studio</span>
        </div>
      </header>

      <div className="grid gap-4">
        {modules.map((module) => (
          <article key={module.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white">{module.name}</h3>
                <p className="text-sm text-slate-400">{module.description}</p>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-amber-200">{module.signal}</span>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {lanes.map((lane) => (
                <div key={lane.key} className="rounded-xl bg-black/30 p-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{lane.label}</span>
                    <span>{module.coverage[lane.key]}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div
                      className={\`h-full rounded-full \${lane.tone}\`}
                      style={{ width: \`\${module.coverage[lane.key]}%\` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">Feature readiness</p>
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
