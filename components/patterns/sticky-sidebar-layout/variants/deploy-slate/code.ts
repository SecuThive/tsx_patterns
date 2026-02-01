import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const tracks = [
  {
    id: 'release',
    title: 'Release checklist',
    summary: 'Tasks required before the sticky shell ships.',
    stage: 'Go live',
    tasks: [
      { label: 'Argo rollout 25% ➜ 100%', owner: 'SRE', done: false },
      { label: 'QA sign-off recorded in Linear', owner: 'QA', done: true },
      { label: 'Cache warm + CDN purge', owner: 'Platform', done: false },
    ],
    metrics: [
      { label: 'Change window', value: '09:00-11:00 PT' },
      { label: 'Owners', value: '3 active' },
    ],
  },
  {
    id: 'communications',
    title: 'Comms slate',
    summary: 'Email, social, and in-product trays.',
    stage: 'Broadcast',
    tasks: [
      { label: 'Changelog published', owner: 'Docs', done: true },
      { label: 'Lifecycle email queued', owner: 'Lifecycle', done: false },
      { label: 'Status page note drafted', owner: 'Comms', done: false },
    ],
    metrics: [
      { label: 'Audience size', value: '184K' },
      { label: 'Localization', value: '3 languages' },
    ],
  },
  {
    id: 'post-launch',
    title: 'Post-launch watch',
    summary: 'Telemetry and response loops.',
    stage: 'Stabilize',
    tasks: [
      { label: 'PagerDuty war room ready', owner: 'Ops', done: true },
      { label: 'Dashboard pinned to TV', owner: 'Analytics', done: true },
      { label: 'Customer hotline staffed', owner: 'CS', done: false },
    ],
    metrics: [
      { label: 'Watch window', value: 'First 36h' },
      { label: 'Retro date', value: 'May 28' },
    ],
  },
];

const currentTrack = 'release';

export function DeploySlateStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-[#bac8ff] bg-[#f5f8ff] p-8 text-[#0f1b3d] font-['Satoshi']">
      <div className="grid gap-10 md:grid-cols-[260px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div className="rounded-[28px] border border-[#c7d4ff] bg-white p-6 shadow-[0_25px_60px_rgba(98,125,255,0.2)]">
            <p className="text-xs uppercase tracking-[0.45em] text-[#4f6bed]">Deploy slate</p>
            <h2 className="mt-3 text-3xl font-semibold">Focused checklist layout with a sticky stage rail.</h2>
            <p className="mt-3 text-sm text-[#4c5770]">Great for release managers pairing ops with comms.</p>
          </div>
          <nav className="space-y-2" aria-label="Deploy slate stages">
            {tracks.map((track) => {
              const active = track.id === currentTrack;
              return (
                <a
                  key={track.id}
                  href={\`#\${track.id}\`}
                  className={\`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition \${active ? 'border-[#4f6bed] bg-[#e0e7ff]' : 'border-[#d7e0ff] bg-white hover:border-[#b1c0ff]'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#4f6bed]">{track.stage}</p>
                    <p>{track.title}</p>
                  </div>
                  <svg viewBox="0 0 12 12" className="h-3 w-3 text-[#4f6bed]" aria-hidden="true">
                    <circle cx="6" cy="6" r="5" fill="currentColor" opacity={active ? 1 : 0.4} />
                  </svg>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {tracks.map((track) => (
            <article
              key={track.id}
              id={track.id}
              className="rounded-[28px] border border-[#c7d4ff] bg-white p-6 shadow-[0_25px_60px_rgba(79,107,237,0.18)]"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#4f6bed]">
                <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#4f6bed] via-[#a855f7] to-[#f472b6]" />
                {track.stage}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-[#0f1b3d]">{track.summary}</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {track.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-[#dbe3ff] bg-[#eef2ff] p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-[#4c5770]">{metric.label}</p>
                    <p className="mt-2 text-lg font-semibold text-[#0f1b3d]">{metric.value}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#4c5770]">
                {track.tasks.map((task) => (
                  <li key={task.label} className="flex items-center gap-3 rounded-2xl border border-[#e2e9ff] bg-[#f7f8ff] px-4 py-2">
                    <span
                      className={\`inline-flex h-5 w-5 items-center justify-center rounded-full border text-[11px] \${task.done ? 'border-[#4f6bed] bg-[#4f6bed] text-white' : 'border-[#b0c2ff] text-[#4f6bed]'}\`}
                    >
                      {task.done ? '✓' : ''}
                    </span>
                    <div className="flex flex-1 items-center justify-between gap-4">
                      <p>{task.label}</p>
                      <span className="text-xs uppercase tracking-[0.3em] text-[#8791b5]">{task.owner}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DeploySlateStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
