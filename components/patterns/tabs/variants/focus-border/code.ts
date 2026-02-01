import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'overview',
    label: 'Overview',
    headline: 'Track every dependency in flight',
    copy: 'Timeline, owners, and downstream systems stay tied to a single source of truth.',
    actions: ['Add dependency', 'Share brief'],
  },
  {
    id: 'risks',
    label: 'Risks',
    headline: 'Escalations show impact surface area',
    copy: 'Severity, blast radius, and recovery steps stay visible for sponsors.',
    actions: ['Capture blocker', 'Page owner'],
  },
  {
    id: 'reviews',
    label: 'Reviews',
    headline: 'Design, eng, and QA readouts sync here',
    copy: 'Drop figma links, sandbox URLs, and test notes without losing history.',
    actions: ['Book review', 'Attach notes'],
  },
] as const;

export function FocusBorderTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="rounded-3xl border border-white/15 bg-zinc-950/80 p-6 text-white">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={\`rounded-2xl border px-4 py-2 text-sm font-medium transition \${activeId === tab.id ? 'border-white text-white' : 'border-white/15 text-white/60 hover:text-white'}\`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-white/60 p-6 shadow-[0_0_20px_rgba(255,255,255,0.35)]">
        <p className="text-xs uppercase tracking-[0.4em] text-white/50">Signal</p>
        <h3 className="mt-2 text-2xl font-semibold">{active.headline}</h3>
        <p className="mt-3 text-sm text-white/70">{active.copy}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {active.actions.map((action) => (
            <button
              key={action}
              type="button"
              className="rounded-full border border-white/30 px-4 py-1.5 text-xs font-semibold text-white/80"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FocusBorderTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
