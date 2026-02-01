import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const feed = [
  {
    title: 'Executive AMA question',
    detail: 'Ops asked for burn reduction slide.',
    tag: 'Leadership',
  },
  {
    title: 'Customer mention',
    detail: 'Align Labs shared a win on social.',
    tag: 'Social',
  },
  {
    title: 'Automation paused',
    detail: 'Billing sync waiting for new key.',
    tag: 'System',
  },
];

export function HorizonFeedNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-white/15 bg-gradient-to-br from-[#0b1624] via-[#0c1f33] to-[#050a14] p-8 text-white font-['Space_Grotesk']">
      <div className="grid gap-6 md:grid-cols-[1.2fr,1fr]">
        <div className="space-y-4">
          <header className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.5em] text-white/60">Horizon feed</p>
            <p className="mt-2 text-sm text-white/70">Pipes timeline, social, and system alerts through one rail.</p>
          </header>
          <div className="space-y-3">
            {feed.map((item) => (
              <article key={item.title} className="flex items-center justify-between rounded-[26px] border border-white/10 bg-black/30 px-5 py-4">
                <div>
                  <p className="text-base font-semibold">{item.title}</p>
                  <p className="text-xs text-white/60">{item.detail}</p>
                </div>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-white/70">{item.tag}</span>
              </article>
            ))}
          </div>
        </div>
        <aside className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-sm text-white/70">
          <p className="text-xs uppercase tracking-[0.45em] text-white/60">Quiet hours</p>
          <p className="mt-2">Routing slows between 19:00 and 06:00. Anything tagged Critical ignores the buffer.</p>
          <p className="mt-4 text-xs uppercase tracking-[0.35em] text-white/50">Routing
            <span className="ml-2 rounded-full border border-white/20 px-2 py-0.5 text-[10px] text-white/70">Auto</span>
          </p>
        </aside>
      </div>
    </section>
  );
}

export default HorizonFeedNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
