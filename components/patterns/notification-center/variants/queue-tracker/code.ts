import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const queues = [
  {
    id: 'critical',
    label: 'Critical lane',
    items: [
      { title: 'Escalate contract redline', meta: 'Legal · needs VP' },
      { title: 'Incident wrap ready', meta: 'Ops · add CTA recap' },
    ],
  },
  {
    id: 'upcoming',
    label: 'Upcoming',
    items: [
      { title: 'CS pulse call', meta: 'Tomorrow 09:00' },
      { title: 'Advisory clip upload', meta: 'Waiting on media team' },
    ],
  },
];

const filters = ['All', 'Critical', 'Customer', 'System'];

export function QueueTrackerNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-[#101828] bg-[#05060c] p-8 text-white font-['Space_Grotesk']">
      <div className="grid gap-6 lg:grid-cols-[220px,1fr]">
        <aside className="space-y-4">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.45em] text-white/60">Filters</p>
            <div className="mt-3 space-y-2 text-sm">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={\`w-full rounded-2xl border border-white/10 px-3 py-2 text-left transition hover:border-white/40 \${filter === 'All' ? 'bg-white/15 text-white' : 'text-white/70'}\`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-4 text-sm text-white/70">
            <p className="text-xs uppercase tracking-[0.45em] text-white/50">Auto routing</p>
            <p className="mt-2">Critical lane pushes to ops bridge when more than 2 items are unassigned.</p>
          </div>
        </aside>
        <div className="space-y-5">
          {queues.map((queue) => (
            <article key={queue.id} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.45em] text-white/60">{queue.label}</p>
                <span className="text-sm text-white/50">{queue.items.length} open</span>
              </div>
              <ul className="mt-4 space-y-3">
                {queue.items.map((item) => (
                  <li key={item.title} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm">
                    <div>
                      <p className="text-base font-semibold">{item.title}</p>
                      <p className="text-xs text-white/60">{item.meta}</p>
                    </div>
                    <button type="button" className="text-xs text-white/60 underline">Route</button>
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

export default QueueTrackerNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
