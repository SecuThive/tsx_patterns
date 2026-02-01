import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'marketing',
    label: 'Marketing',
    subtitle: 'Campaign velocity',
    hero: 'Northwind Summit',
    detail: 'Paid + lifecycle teams coordinate touchpoints and approvals in one view.',
    stat: '14 live initiatives',
    swatch: 'from-orange-500/80 to-pink-500/60'
  },
  {
    id: 'product',
    label: 'Product',
    subtitle: 'Roadmap sync',
    hero: 'Signal Console',
    detail: 'Design, research, and eng log blockers and scope changes with instant context.',
    stat: '6 critical flags',
    swatch: 'from-blue-500/70 to-indigo-500/60'
  },
  {
    id: 'support',
    label: 'Support',
    subtitle: 'Quality loops',
    hero: 'Customer Health',
    detail: 'Escalations are bundled with full thread history so fixes land faster.',
    stat: '18 at-risk accounts',
    swatch: 'from-teal-500/80 to-emerald-500/60'
  }
] as const;

export function CardPivotTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="grid gap-6 md:grid-cols-[260px_minmax(0,1fr)]">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={\`w-full rounded-xl px-4 py-3 text-left text-sm transition \${activeId === tab.id ? 'bg-white/5 text-white' : 'text-white/60 hover:text-white'}\`}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">{tab.subtitle}</p>
            <p className="mt-1 font-semibold">{tab.label}</p>
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <div className={\`h-32 bg-gradient-to-r \${active.swatch} blur-[1px]\`} />
        <div className="-mt-10 rounded-t-3xl bg-zinc-950/90 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">{active.subtitle}</p>
          <h3 className="mt-2 text-3xl font-semibold text-white">{active.hero}</h3>
          <p className="mt-3 text-sm text-white/70">{active.detail}</p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-white/80">
            {active.stat}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardPivotTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
