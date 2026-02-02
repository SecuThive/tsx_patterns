import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const tiers = [
  {
    id: 'essential',
    name: 'Essential',
    price: '$19 seat/mo',
    summary: 'Baseline governance for small teams.',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$39 seat/mo',
    summary: 'Rollout-ready controls plus automations.',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    summary: 'Enterprise guardrails, SLAs, and audits.',
  },
];

const featureGroups = [
  {
    label: 'Access + Identity',
    features: ['SSO (SAML/SCIM)', 'Role templates', 'Field-level policies'],
  },
  {
    label: 'Automation',
    features: ['Playbook builder', 'Runtime webhooks', 'Scheduled exports'],
  },
  {
    label: 'Proof + Compliance',
    features: ['Evidence locker', 'HIPAA appendix', 'Regional data zones'],
  },
];

const availability: Record<string, Record<string, 'full' | 'partial' | 'none'>> = {
  'SSO (SAML/SCIM)': { essential: 'partial', pro: 'full', enterprise: 'full' },
  'Role templates': { essential: 'full', pro: 'full', enterprise: 'full' },
  'Field-level policies': { essential: 'none', pro: 'partial', enterprise: 'full' },
  'Playbook builder': { essential: 'full', pro: 'full', enterprise: 'full' },
  'Runtime webhooks': { essential: 'none', pro: 'partial', enterprise: 'full' },
  'Scheduled exports': { essential: 'partial', pro: 'full', enterprise: 'full' },
  'Evidence locker': { essential: 'partial', pro: 'full', enterprise: 'full' },
  'HIPAA appendix': { essential: 'none', pro: 'partial', enterprise: 'full' },
  'Regional data zones': { essential: 'none', pro: 'partial', enterprise: 'full' },
};

const badgeTone = {
  full: 'bg-emerald-500/15 text-emerald-500 ring-emerald-500/20',
  partial: 'bg-amber-500/10 text-amber-500 ring-amber-500/20',
  none: 'bg-slate-400/10 text-slate-500 ring-slate-400/30',
} as const;

export default function SignalGridPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/40 p-8 text-sm text-slate-200 shadow-2xl shadow-slate-950/40">
      <div className="flex flex-wrap items-end gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Signal Grid</p>
          <h1 className="text-2xl font-semibold text-white">Choose the runway that matches your controls</h1>
          <p className="mt-2 max-w-2xl text-slate-400">
            Every column keeps mission-critical proof next to the price so procurement, IT, and ops see the same story.
          </p>
        </div>
        <div className="flex gap-3 text-xs">
          <span className="rounded-full border border-white/10 px-3 py-1 text-slate-300">SOC 2 Renewed</span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-slate-300">Data residency</span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-slate-300">Roadmap attached</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              <th className="min-w-[220px] py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Capability</th>
              {tiers.map((tier) => (
                <th key={tier.id} className="min-w-[180px] py-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <div className="text-base font-semibold text-white">{tier.name}</div>
                  <div className="text-sm text-slate-400">{tier.price}</div>
                  <div className="mt-1 text-xs text-slate-500">{tier.summary}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {featureGroups.map((group) => (
              <tr key={group.label}>
                <td className="py-5 align-top">
                  <div className="text-sm font-semibold text-white">{group.label}</div>
                  <ol className="mt-2 space-y-2">
                    {group.features.map((feature) => (
                      <li key={feature} className="text-sm text-slate-400">
                        {feature}
                      </li>
                    ))}
                  </ol>
                </td>
                {tiers.map((tier) => (
                  <td key={tier.id} className="py-5 align-top">
                    {group.features.map((feature) => {
                      const state = availability[feature][tier.id];
                      return (
                        <div key={feature} className="mb-2 flex items-center gap-2 text-xs">
                          <span className={\`rounded-full px-2 py-1 font-medium ring-1 ring-inset \${badgeTone[state]}\`}>
                            {state === 'full' ? 'Included' : state === 'partial' ? 'Add-on' : '—'}
                          </span>
                          <span className="text-slate-400">{feature.split(' ')[0]}</span>
                        </div>
                      );
                    })}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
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
