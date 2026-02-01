import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'customer',
    label: 'Customer',
    title: 'Voice of customer stitched into sprint',
    body: 'Highlight real quotes, clips, and the precise workflow pain we are unblocking.',
    badge: 'High priority',
  },
  {
    id: 'ops',
    label: 'Ops',
    title: 'Launch playbook stays versioned',
    body: 'Everyone sees the same truth: owners, sequences, and consented artifacts.',
    badge: 'Playbook ready',
  },
  {
    id: 'finance',
    label: 'Finance',
    title: 'Impact modeled across tiers',
    body: 'Pricing, margin, and contract riders computed for the next quarterly review.',
    badge: 'Model v4',
  },
] as const;

export function SplitPanelTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="grid gap-6 rounded-3xl border border-white/10 bg-zinc-950/80 p-6 text-white lg:grid-cols-[280px_minmax(0,1fr)]">
      <div className="flex flex-col gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={\`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition \${activeId === tab.id ? 'border-white bg-white/10 text-white' : 'border-white/15 text-white/60 hover:text-white'}\`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6">
        <span className="inline-flex rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
          {active.badge}
        </span>
        <h3 className="text-2xl font-semibold">{active.title}</h3>
        <p className="text-sm text-white/70">{active.body}</p>
        <div className="rounded-2xl border border-white/15 bg-zinc-950/60 p-4 text-xs uppercase tracking-[0.3em] text-white/50">
          Shared context → Same decision
        </div>
      </div>
    </div>
  );
}

export default SplitPanelTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
