import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const plans = [
  {
    name: 'Launch',
    price: '$3.5k',
    cadence: 'month',
    roi: '+18% CSAT',
    payback: '4 month payback',
    bullets: ['Centralize intake', 'Audit-ready logs', 'Team onboarding kit'],
  },
  {
    name: 'Scale',
    price: '$7.8k',
    cadence: 'month',
    roi: '+33% cycle speed',
    payback: '3 month payback',
    bullets: ['Dynamic routing', 'AI summarization', 'Change windows'],
  },
  {
    name: 'Value share',
    price: 'Custom',
    cadence: 'revenue share',
    roi: '+41% pipeline influence',
    payback: 'Usage aligned',
    bullets: ['Partner co-selling', 'FinOps review', 'Executive sponsor'],
  },
];

export function ImpactPanelsPricingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-b from-[#090b12] via-[#0f172a] to-[#04050a] p-8 text-white">
      <div className="mb-6 flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Impact panels</p>
        <h1 className="text-4xl font-semibold">Lead with ROI, not just price.</h1>
        <p className="text-white/70">Each panel couples price with revenue and retention metrics so CFOs stay aligned.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">{plan.name}</p>
            <p className="mt-4 text-4xl font-semibold">{plan.price}</p>
            <p className="text-sm text-white/60">per {plan.cadence}</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
              <p className="font-semibold">{plan.roi}</p>
              <p className="text-white/70">{plan.payback}</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {plan.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-white" />
                  {bullet}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-6 w-full rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-white/90"
            >
              Explore {plan.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ImpactPanelsPricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
