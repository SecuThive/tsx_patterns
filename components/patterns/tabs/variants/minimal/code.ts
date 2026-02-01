import { type CodeFile } from '@/lib/patterns';

export const files: readonly CodeFile[] = [
  {
    label: 'MinimalTabsPreview.tsx',
    language: 'tsx',
    code: String.raw`'use client';

import { useMemo, useState } from 'react';

import { cn } from '@/lib/utils';

type MinimalTab = {
  id: string;
  label: string;
  title: string;
  description: string;
  meta: string;
  checklist: readonly string[];
};

const tabs: readonly MinimalTab[] = [
  {
    id: 'launch',
    label: 'Launch plan',
    title: 'Pre-launch funnel checklist',
    description: 'Capture the bare-minimum QA and marketing tasks both teams must align on.',
    meta: 'Product Ops',
    checklist: ['QA the core flows', 'Share the runbook', 'Set metric alerts']
  },
  {
    id: 'handoff',
    label: 'Handoff',
    title: 'Design → engineering handoff',
    description: 'Bundle component tokens and accessibility notes that devs can copy straight from Figma.',
    meta: 'Design System',
    checklist: ['Validate contrast ratios', 'Define keyboard traps', 'Map component tokens']
  },
  {
    id: 'report',
    label: 'Report',
    title: 'Sprint report snippet',
    description: 'Summarize recent experiments and team health in five concise lines.',
    meta: 'Insights',
    checklist: ['Compare cumulative metrics', 'Attach chart snapshots', 'Highlight decisions']
  }
];

export function MinimalTabsPreview() {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
  const active = useMemo(() => tabs.find((tab) => tab.id === activeId) ?? tabs[0], [activeId]);

  if (!active) {
    return null;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-4 border-b border-white/15">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={cn(
              'group relative pb-3 text-sm font-semibold text-white/60 transition hover:text-white',
              active.id === tab.id && 'text-white'
            )}
            onClick={() => setActiveId(tab.id)}
            aria-pressed={active.id === tab.id}
          >
            {tab.label}
            <span
              className={cn(
                'absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-white transition group-hover:scale-x-100',
                active.id === tab.id && 'scale-x-100 bg-gradient-to-r from-white to-white/60'
              )}
            />
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">{active.meta}</p>
        <h3 className="mt-2 text-xl font-semibold text-white">{active.title}</h3>
        <p className="mt-2 text-sm text-white/70">{active.description}</p>
        <ul className="mt-4 space-y-2 text-sm text-white">
          {active.checklist.map((item) => (
            <li key={item} className="flex items-center gap-2 text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default MinimalTabsPreview;
`
  }
] as const;
