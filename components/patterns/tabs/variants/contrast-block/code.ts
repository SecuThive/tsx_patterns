import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'strategy',
    label: 'Strategy',
    kicker: 'Pillar',
    title: 'Unify billing + provisioning',
    detail: 'Bundle pricing knobs and access control so every new workspace lands activated.',
  },
  {
    id: 'ops',
    label: 'Revenue Ops',
    kicker: 'Motion',
    title: 'Instrument live experiments',
    detail: 'Hold weekly office hours to align sequences and post-mortems in one place.',
  },
  {
    id: 'enablement',
    label: 'Enablement',
    kicker: 'Program',
    title: 'Teach stories, not features',
    detail: 'Record walkthroughs with field leaders and surface friction logs instantly.',
  },
] as const;

export function ContrastBlockTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="space-y-5">
      <div className="grid gap-2 sm:grid-cols-3">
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

      <div className="rounded-3xl border border-white/10 bg-white p-6 text-zinc-900">
        <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">{active.kicker}</p>
        <h3 className="mt-3 text-3xl font-semibold text-zinc-900">{active.title}</h3>
        <p className="mt-3 text-sm text-zinc-600">{active.detail}</p>
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs uppercase tracking-[0.3em] text-zinc-500">
          Cross-team ritual
        </div>
      </div>
    </div>
  );
}

export default ContrastBlockTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
