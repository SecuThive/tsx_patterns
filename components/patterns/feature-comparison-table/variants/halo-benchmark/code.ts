import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const tiers = [
  {
    name: 'Studio',
    badge: 'Most popular',
    price: '$2.4k / month',
    metrics: [
      { label: 'Launch speed', value: '+28%' },
      { label: 'Stakeholder CSAT', value: '4.8/5' },
      { label: 'Proof freshness', value: '< 8h' },
    ],
    inclusions: ['Persona routing', 'Launch brief sync', 'Multi-board compare'],
  },
  {
    name: 'Mesh',
    badge: 'New',
    price: '$4.1k / month',
    metrics: [
      { label: 'Approval compression', value: '36%' },
      { label: 'Audit incidents', value: '0 reported' },
      { label: 'Partner-ready decks', value: 'Unlimited' },
    ],
    inclusions: ['Field-level diffing', 'Compliance watermarking', 'Escalation pager'],
  },
  {
    name: 'Halo',
    badge: 'Enterprise',
    price: 'Custom',
    metrics: [
      { label: 'Parallel workstreams', value: '12 +' },
      { label: 'SLA', value: '24/7 global' },
      { label: 'Change history', value: 'Indefinite' },
    ],
    inclusions: ['Air-gapped region', 'Private proofs', 'Dedicated analyst pod'],
  },
];

export default function HaloBenchmarkPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-b from-slate-950 to-black p-8 text-slate-200">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Halo Benchmark</p>
        <h2 className="text-3xl font-semibold text-white">Benchmarks baked directly into the comparison cards</h2>
        <p className="max-w-3xl text-slate-400">Each plan card brings its headline KPI lift and proof stats to the surface so stakeholders can judge value faster.</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tiers.map((tier) => (
          <article key={tier.name} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
            <span className="w-fit rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-400">
              {tier.badge}
            </span>
            <div>
              <h3 className="text-2xl font-semibold text-white">{tier.name}</h3>
              <p className="text-sm text-slate-400">{tier.price}</p>
            </div>
            <dl className="space-y-3 text-sm">
              {tier.metrics.map((metric) => (
                <div key={metric.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-3 py-2">
                  <dt className="text-slate-400">{metric.label}</dt>
                  <dd className="font-semibold text-white">{metric.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="space-y-2 text-sm text-white">
              {tier.inclusions.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {item}
                </li>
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
