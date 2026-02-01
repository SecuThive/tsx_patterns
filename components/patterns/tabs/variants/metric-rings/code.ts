import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useMemo, useState } from 'react';

const tabs = [
  {
    id: 'acquisition',
    label: 'Acquisition',
    metric: 68,
    headline: 'Organic + partner sourced pipeline stabilized.',
    detail: 'Launch the refreshed comparison hub and bundle partner incentives.',
    meta: ['4 launch kits', '2 nurture tracks']
  },
  {
    id: 'activation',
    label: 'Activation',
    metric: 54,
    headline: 'Onboarding drop-offs happening on workspace invite.',
    detail: 'Prototype auto-provisioning plus concierge review for priority accounts.',
    meta: ['7 friction logs', '3 experiments running']
  },
  {
    id: 'retention',
    label: 'Retention',
    metric: 82,
    headline: 'Creative teams stick when handoff rituals stay visible.',
    detail: 'Bundle artifact reviews, retro notes, and async approvals in one channel.',
    meta: ['NPS 62', 'Renewals +9%']
  }
] as const;

export function MetricRingsTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;
  const ringStyle = useMemo(() => ({
    background: \`conic-gradient(#a855f7 \${active.metric}%, rgba(255,255,255,0.08) \${active.metric}% 100%)\`,
  }), [active.metric]);

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-white/5 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={\`min-w-[140px] rounded-xl px-4 py-3 text-left text-sm font-medium transition \${activeId === tab.id ? 'bg-white text-zinc-950' : 'text-white/70 hover:text-white'}\`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 p-6">
        <div className="flex items-center gap-6">
          <div className="relative h-24 w-24 shrink-0">
            <div className="absolute inset-0 rounded-full border border-white/15" />
            <div className="absolute inset-[6px] rounded-full border border-white/20" />
            <div className="absolute inset-0 rounded-full" style={ringStyle} />
            <div className="absolute inset-[14px] flex items-center justify-center rounded-full bg-zinc-950 text-2xl font-semibold text-white">
              {active.metric}%
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">Signal health</p>
            <p className="text-lg font-semibold text-white">{active.headline}</p>
            <p className="text-sm text-white/70">{active.detail}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-semibold text-white/70">
          {active.meta.map((item) => (
            <span key={item} className="rounded-full border border-white/15 px-3 py-1">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MetricRingsTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
