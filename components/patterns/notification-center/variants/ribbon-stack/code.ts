import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const ribbons = [
  {
    title: 'Plan review note',
    body: 'Slide 7 needs updated ARR numbers before sharing.',
    owner: 'Finance desk',
    time: '5m',
  },
  {
    title: 'Partner spotlight draft',
    body: 'Quote received from Driftline, waiting for brand polish.',
    owner: 'Partner lead',
    time: '26m',
  },
  {
    title: 'Beta request',
    body: 'Northwind wants early access to the notification shell.',
    owner: 'Success pod',
    time: '1h',
  },
];

export function RibbonStackNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-[#ffe5f2] bg-[#fff5fa] p-8 text-[#3f0f24] font-['Plus_Jakarta_Sans']">
      <div className="mx-auto max-w-3xl space-y-4">
        {ribbons.map((ribbon, index) => (
          <article key={ribbon.title} className="flex items-center gap-4 rounded-[28px] border border-[#ffd4e8] bg-white px-5 py-4">
            <span className="text-2xl font-semibold text-[#f06292]">{String(index + 1).padStart(2, '0')}</span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between text-xs uppercase tracking-[0.35em] text-[#c72f6b]">
                <span>{ribbon.owner}</span>
                <span>{ribbon.time}</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold text-[#3f0f24]">{ribbon.title}</h3>
              <p className="text-sm text-[#a33d63]">{ribbon.body}</p>
            </div>
            <button type="button" className="rounded-full border border-[#ffcfe3] px-4 py-2 text-sm text-[#c72f6b] hover:border-[#f06292]">
              Acknowledge
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RibbonStackNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
