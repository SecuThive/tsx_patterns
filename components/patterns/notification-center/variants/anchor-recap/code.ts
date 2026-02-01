import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const recap = [
  {
    title: 'Exec follow up',
    meta: 'Tomorrow 09:00',
    action: 'Slides ready',
  },
  {
    title: 'Customer spotlight',
    meta: 'Scheduling video edit',
    action: 'Review script',
  },
  {
    title: 'System reminder',
    meta: 'Rotate log tokens',
    action: 'Approve change',
  },
];

export function AnchorRecapNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-[#e3e2ff] bg-[#f7f7ff] p-8 text-[#151238] font-['Satoshi']">
      <div className="space-y-4">
        {recap.map((item) => (
          <article key={item.title} className="rounded-[26px] border border-[#d5d4ff] bg-white p-5 shadow-[0_20px_45px_rgba(21,18,56,0.08)]">
            <div className="flex flex-wrap items-center justify-between text-xs uppercase tracking-[0.35em] text-[#5d5ab4]">
              <span>{item.meta}</span>
              <span className="rounded-full border border-[#d5d4ff] px-3 py-1 text-[10px] text-[#5d5ab4]">{item.action}</span>
            </div>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AnchorRecapNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
