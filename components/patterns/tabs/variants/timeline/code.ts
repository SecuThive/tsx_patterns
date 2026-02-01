import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'discover',
    label: 'Discover',
    marker: 'Week 01',
    notes: [
      'Stakeholder interviews recorded',
      'Journey heatmap published',
      'Success metrics locked'
    ],
  },
  {
    id: 'design',
    label: 'Design',
    marker: 'Week 03',
    notes: [
      'Token map finalized',
      'Prototype shared in Loom',
      'Feedback tour scheduled'
    ],
  },
  {
    id: 'build',
    label: 'Build',
    marker: 'Week 05',
    notes: [
      'Stories ready for dev',
      'Perf budget committed',
      'QA checklist assigned'
    ],
  },
] as const;

export function TimelineTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="space-y-5">
      <div className="flex gap-3 overflow-x-auto rounded-2xl border border-white/15 bg-white/5 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={\`rounded-xl px-4 py-2 text-sm font-semibold transition \${activeId === tab.id ? 'bg-white text-zinc-950' : 'text-white/70 hover:text-white'}\`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-950 via-zinc-900 to-slate-950 p-6 text-white">
        <p className="text-xs uppercase tracking-[0.4em] text-white/50">{active.marker}</p>
        <ol className="mt-6 space-y-4">
          {active.notes.map((note) => (
            <li key={note} className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-white" />
              <p className="text-sm text-white/80">{note}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default TimelineTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
