import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const bundles = [
  {
    name: 'Enablement Kit',
    price: '$9k',
    description: 'Quarterly workshops, internal champions program, and rollout templates.',
    includes: ['3 live sessions', 'Custom templates', 'NPS boost playbook'],
  },
  {
    name: 'Compliance Pack',
    price: '$14k',
    description: 'Data residency controls, redaction toolkit, and audit dashboards.',
    includes: ['PII rules engine', 'Audit dashboard', 'Legal review hours'],
  },
  {
    name: 'Signal Data',
    price: '$18k',
    description: 'Warehouse sync, reverse ETL starter, and proactive anomaly pings.',
    includes: ['Warehouse sync', 'Reverse ETL templates', 'Alert webhooks'],
  },
];

export function BundleTilesPricingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white">
      <div className="mb-6 flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Bundle tiles</p>
        <h1 className="text-4xl font-semibold">Attach strategic bundles to any tier.</h1>
        <p className="text-white/70">Each tile holds pricing, outcomes, and quick bullets so upsells feel natural.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {bundles.map((bundle) => (
          <div key={bundle.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">{bundle.name}</p>
            <p className="mt-4 text-3xl font-semibold">{bundle.price}</p>
            <p className="text-sm text-white/70">{bundle.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              {bundle.includes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-white" />
                  {item}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-6 w-full rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-white"
            >
              Add bundle
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BundleTilesPricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
