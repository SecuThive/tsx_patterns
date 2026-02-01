import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'foundations',
    label: 'Foundations',
    badge: 'Playbook',
    title: 'Codify typography and color tokens',
    body: 'Lock spacing, typography, and elevation tokens across surfaces before teams fork the UI.',
    bullet: 'System sync at 92%'
  },
  {
    id: 'experiments',
    label: 'Experiments',
    badge: 'Labs',
    title: 'Preview test variants in isolation',
    body: 'Attach screenshots, copy changes, and owner notes to keep multi-team launches aligned.',
    bullet: '5 variant bundles ready'
  },
  {
    id: 'launch',
    label: 'Launch kit',
    badge: 'Ship',
    title: 'Bundle docs, QA, and rollback plan',
    body: 'Surface blockers, handoffs, and live metrics so GTM teams never guess what ships next.',
    bullet: 'Next window opens in 3 days'
  }
] as const;

export function GlowPanelTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={\`rounded-full border px-4 py-2 text-sm font-medium transition \${activeId === tab.id ? 'border-white/60 bg-white/10 text-white' : 'border-white/15 text-white/60 hover:text-white'}\`}
            onClick={() => setActiveId(tab.id)}
            aria-pressed={activeId === tab.id}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-purple-600/30 via-indigo-600/20 to-transparent p-6 shadow-[0_0_120px_rgba(99,102,241,0.25)]">
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/70">{active.badge}</p>
        <h3 className="mt-3 text-2xl font-semibold text-white">{active.title}</h3>
        <p className="mt-2 text-sm text-white/80">{active.body}</p>
        <p className="mt-6 text-xs font-semibold text-white/70">{active.bullet}</p>
      </div>
    </div>
  );
}

export default GlowPanelTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
