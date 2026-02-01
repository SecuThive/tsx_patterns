import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const stages = [
  {
    id: 'alignment',
    title: 'Alignment canvas',
    summary: 'Product, brand, and enablement share one source of truth.',
    progress: 82,
    checklist: [
      'Executive story recorded and transcribed.',
      'RACI grid pinned with accountable owners.',
      'Conflict board cleared with notes.',
    ],
    owners: ['PMM', 'Design'],
    eta: 'Thu • 16:00 PT',
    note: 'Tone review scheduled with the brand studio.',
  },
  {
    id: 'prototype',
    title: 'Prototype stack',
    summary: 'Hi-fi flows plus motion studies for hero + sticky shell.',
    progress: 64,
    checklist: [
      'Figma variants wired to tokens for dark/light.',
      'Microcopy placeholders swapped for final text.',
      'Accessibility pass complete for focus states.',
    ],
    owners: ['Design', 'Eng'],
    eta: 'Fri • 11:00 PT',
    note: 'Need confirmation on particle shader budget.',
  },
  {
    id: 'gtm',
    title: 'GTM plays',
    summary: 'Launch tactics stacked with owner, channel, and uplift.',
    progress: 58,
    checklist: [
      'Revenue enablement doc shared in Notion.',
      'Lifecycle emails staged in Braze.',
      'Paid social concepts awaiting legal.',
    ],
    owners: ['Growth', 'Success'],
    eta: 'Mon • 09:00 PT',
    note: 'Budget unlock pending CFO nod.',
  },
  {
    id: 'post-launch',
    title: 'Post-launch care',
    summary: 'Instrumentation, alerts, and retro loops.',
    progress: 35,
    checklist: [
      'On-call matrix extended through T+5.',
      'Retro survey drafted for customers.',
      'Signal routing tested in PagerDuty.',
    ],
    owners: ['Ops', 'Support'],
    eta: 'Wed • 13:00 PT',
    note: 'Need DBA confirmation for automated backups.',
  },
];

const currentStage = 'alignment';

export function PlaybookStackStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-cyan-400/20 bg-gradient-to-br from-[#03111c] via-[#041f33] to-[#01060b] p-8 text-cyan-50 font-['Space_Grotesk']">
      <div className="grid gap-10 md:grid-cols-[250px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/80">Playbook stack</p>
            <h2 className="mt-2 text-3xl font-semibold">Every stage lives in one sticky rail.</h2>
            <p className="mt-3 text-sm text-cyan-100/80">Great for playbooks that pair tactical checklists with editorial polish.</p>
          </div>
          <nav className="space-y-2" aria-label="Playbook stages">
            {stages.map((stage) => {
              const active = stage.id === currentStage;
              return (
                <a
                  key={stage.id}
                  href={\`#\${stage.id}\`}
                  className={\`block rounded-2xl border px-4 py-3 text-sm transition \${active ? 'border-cyan-300 bg-white/10' : 'border-white/10 hover:border-cyan-200/50'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.4em] text-cyan-200/80">{stage.title}</p>
                      <p className="text-cyan-100/70">{stage.summary}</p>
                    </div>
                    <span className="text-lg font-semibold text-cyan-200">{stage.progress}%</span>
                  </div>
                  <div className="mt-3 h-1.5 w-full rounded-full bg-white/10">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-400"
                      style={{ width: \`\${stage.progress}%\` }}
                    />
                  </div>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {stages.map((stage) => (
            <article
              key={stage.id}
              id={stage.id}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_60px_rgba(1,7,15,0.55)] backdrop-blur"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.5em] text-cyan-200/70">
                <span className="rounded-full border border-white/20 px-3 py-1 text-[10px]">{stage.eta}</span>
                Owners
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-sm font-semibold text-cyan-100">
                {stage.owners.map((owner) => (
                  <span key={owner} className="rounded-full bg-white/10 px-3 py-1">
                    {owner}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-white">{stage.summary}</h3>
              <ul className="mt-4 space-y-2 text-sm text-cyan-100/80">
                {stage.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-cyan-300/40 text-[10px]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 to-transparent p-4 text-sm text-cyan-100/80">
                {stage.note}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PlaybookStackStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
