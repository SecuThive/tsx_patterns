import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const inbox = [
  {
    label: 'Ops command',
    summary: 'Pager rotation confirmed for weekend shift.',
    detail: 'Anna accepted swap with Malik.',
  },
  {
    label: 'Live metrics',
    summary: 'Latency spiked 6% in EU region.',
    detail: 'Auto scaling already engaged.',
  },
  {
    label: 'Exec follow up',
    summary: 'Add cost per launch to briefing doc.',
    detail: 'Finance pushed numbers in the tracker.',
  },
];

export function OpsInboxNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#04060b] p-8 text-white font-['Space_Grotesk']">
      <div className="grid gap-6 md:grid-cols-[260px,1fr]">
        <aside className="rounded-[28px] border border-white/10 bg-white/5 p-5">
          <p className="text-xs uppercase tracking-[0.45em] text-white/60">Ops inbox</p>
          <p className="mt-2 text-sm text-white/70">Auto sorts by urgency and owner.</p>
          <div className="mt-4 space-y-2 text-sm">
            {['All', 'Ops', 'Exec', 'Customers'].map((pill) => (
              <button
                key={pill}
                type="button"
                className={\`w-full rounded-2xl border border-white/15 px-3 py-2 text-left transition \${pill === 'All' ? 'bg-white/15 text-white' : 'text-white/70 hover:border-white/40'}\`}
              >
                {pill}
              </button>
            ))}
          </div>
        </aside>
        <div className="space-y-4">
          {inbox.map((entry) => (
            <article key={entry.summary} className="rounded-[26px] border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-white/60">{entry.label}</p>
              <h3 className="mt-2 text-xl font-semibold">{entry.summary}</h3>
              <p className="text-sm text-white/70">{entry.detail}</p>
              <div className="mt-4 flex gap-2 text-xs text-white/60">
                <button type="button" className="rounded-full border border-white/20 px-4 py-1.5">Open detail</button>
                <button type="button" className="rounded-full border border-white/20 px-4 py-1.5">Reassign</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OpsInboxNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
