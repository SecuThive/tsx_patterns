import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'story',
    label: 'Narrative',
    lead: 'Frame the why',
    bullets: ['Problem statement', 'North-star clip', 'Guardrails'],
    panel: 'Keep the "why" short, visual, and tied to a measurable outcome.',
  },
  {
    id: 'system',
    label: 'System map',
    lead: 'Diagram ripple effects',
    bullets: ['APIs touched', 'Teams on call', 'Fallbacks'],
    panel: 'Surface downstream owners early so approvals land before lock.',
  },
  {
    id: 'success',
    label: 'Signals',
    lead: 'Measure true adoption',
    bullets: ['Usage stories', 'Leading metric', 'Rollback trigger'],
    panel: 'Marry quant dashboards with qualitative notes to steer next sprint.',
  },
] as const;

export function GridSpecTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-6 text-white">
      <div className="grid gap-3 md:grid-cols-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={\`rounded-2xl border px-4 py-3 text-left transition \${activeId === tab.id ? 'border-white text-white' : 'border-white/15 text-white/60 hover:text-white'}\`}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">0{tabs.indexOf(tab) + 1}</p>
            <p className="mt-2 text-lg font-semibold">{tab.label}</p>
            <p className="text-sm text-white/60">{tab.lead}</p>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-[240px_minmax(0,1fr)]">
        <div className="rounded-2xl border border-white/15 p-4 text-sm text-white/70">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">Checklist</p>
          <ul className="mt-3 space-y-2">
            {active.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/15 p-5">
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">Panel</p>
          <p className="mt-3 text-base text-white/80">{active.panel}</p>
        </div>
      </div>
    </div>
  );
}

export default GridSpecTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
