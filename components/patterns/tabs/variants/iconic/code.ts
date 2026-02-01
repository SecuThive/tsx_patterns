import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'research',
    label: 'Research',
    icon: '🔎',
    highlight: 'Fresh field notes',
    description: 'Five in-lab sessions laddered into the next onboarding sprint.',
  },
  {
    id: 'design',
    label: 'Design',
    icon: '🎨',
    highlight: 'Tokens locked',
    description: 'Motion + type scale landed, now pairing on data viz primitives.',
  },
  {
    id: 'engineering',
    label: 'Engineering',
    icon: '🛠️',
    highlight: 'Preview shipped',
    description: 'Beta behind feature flag with observability hooks wired in.',
  },
  {
    id: 'success',
    label: 'Success',
    icon: '🤝',
    highlight: 'Playbooks recorded',
    description: 'Rollout scripts and customer stories stitched to launch kit.',
  },
] as const;

export function IconicTabsPreview() {
  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId)!;

  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 text-white">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveId(tab.id)}
            className={\`flex flex-col gap-1 rounded-2xl border px-4 py-3 text-left transition \${activeId === tab.id ? 'border-white text-white' : 'border-white/15 text-white/60 hover:text-white'}\`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="text-sm font-semibold">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.35em] text-white/50">{active.label}</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">{active.highlight}</h3>
        <p className="mt-2 text-sm text-white/70">{active.description}</p>
      </div>
    </div>
  );
}

export default IconicTabsPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
