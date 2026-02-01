import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'flow',
    label: 'Handoff Ritual',
    time: 'Thursday · 15 min',
    summary: 'Share iteration clips, async decisions, and QA owners before the weekly ship room.',
    checklist: ['Clarity clips uploaded', 'Risks logged in Linear'],
  },
  {
    id: 'launchpad',
    label: 'Launchpad',
    time: 'Friday · 20 min',
    summary: 'Stage GTM artifacts, preview press kit, and approve regional tweaks in one pass.',
    checklist: ['Press blurbs drafted', 'Localization ready'],
  },
  {
    id: 'retro',
    label: 'Retro Lite',
    time: 'Monday · 10 min',
    summary: 'Fast pulse on wins, replays, and experiment data before opening next sprint.',
    checklist: ['Metrics piped in', 'Follow-ups assigned'],
  },
] as const;

export function PillCarouselTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto rounded-full border border-white/15 bg-white/5 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={\`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition \${activeId === tab.id ? 'bg-white text-zinc-950' : 'text-white/70 hover:text-white'}\`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-zinc-900 to-black p-6 text-white">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/40">
          <span>Agenda</span>
          <span>{active.time}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold">{active.label}</h3>
        <p className="mt-2 text-sm text-white/70">{active.summary}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {active.checklist.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-[10px] uppercase tracking-[0.2em]">OK</span>
              <span className="text-white/80">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default PillCarouselTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
