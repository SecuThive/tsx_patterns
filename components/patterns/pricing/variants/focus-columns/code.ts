import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const plans = [
  {
    name: 'Lite',
    price: '$29',
    description: 'Single team, email support, and unlimited viewers.',
    features: ['Up to 10 creators', 'Version history', 'Community help'],
  },
  {
    name: 'Pro',
    price: '$69',
    description: 'Cross-team collaboration, SSO, and analytics exports.',
    features: ['Unlimited creators', 'SSO + SCIM', 'Usage analytics'],
    highlight: 'Best value',
  },
  {
    name: 'Enterprise',
    price: 'Contact us',
    description: 'Multi-region data, dedicated CSM, and roadmap influence.',
    features: ['Data residency', 'Dedicated CSM', 'Roadmap sessions'],
  },
];

export function FocusColumnsPricingPreview() {
  return (
    <section className="rounded-[32px] border border-ink-100 bg-white p-8 text-ink-900">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-ink-400">Focus columns</p>
        <h1 className="text-4xl font-semibold">Simple columns built for clarity.</h1>
        <p className="text-ink-500">Use when you want pricing transparency without heavy gradients.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.name} className="rounded-3xl border border-ink-100 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.4em] text-ink-400">{plan.name}</p>
              {plan.highlight && (
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-400">{plan.highlight}</span>
              )}
            </div>
            <p className="mt-4 text-4xl font-semibold">{plan.price}</p>
            <p className="text-sm text-ink-500">{plan.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-ink-600">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-ink-900" />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-6 w-full rounded-full border border-ink-900 px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-ink-900 hover:text-white"
            >
              Select {plan.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FocusColumnsPricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
