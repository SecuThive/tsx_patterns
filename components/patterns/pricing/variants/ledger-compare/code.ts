import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const features = [
  { label: 'Seats included', essential: '25', growth: '100', enterprise: 'Unlimited' },
  { label: 'Automation runs', essential: '250k', growth: '2M', enterprise: 'Custom' },
  { label: 'Data retention', essential: '90 days', growth: '365 days', enterprise: 'Custom' },
  { label: 'Support response', essential: '24 hrs', growth: '4 hrs', enterprise: '1 hr' },
  { label: 'Controls & compliance', essential: 'Baseline', growth: 'SOC2 + SSO', enterprise: 'Full suite' },
];

export function LedgerComparePricingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-white p-8 text-ink-900">
      <div className="mb-6 flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.5em] text-ink-500">Ledger compare</p>
        <h1 className="text-4xl font-semibold">Feature ledger built for fast diligence.</h1>
        <p className="text-ink-500">Ideal when procurement needs crisp answers without exporting CSVs.</p>
      </div>
      <div className="overflow-hidden rounded-3xl border border-ink-100">
        <div className="grid grid-cols-4 bg-ink-50 px-6 py-4 text-sm font-semibold">
          <div>Feature</div>
          <div>Essential</div>
          <div>Growth</div>
          <div>Enterprise</div>
        </div>
        <div className="divide-y divide-ink-100 bg-white text-sm">
          {features.map((row) => (
            <div key={row.label} className="grid grid-cols-4 px-6 py-4">
              <p className="font-semibold">{row.label}</p>
              <p className="text-ink-500">{row.essential}</p>
              <p className="text-ink-500">{row.growth}</p>
              <p className="text-ink-500">{row.enterprise}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LedgerComparePricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
