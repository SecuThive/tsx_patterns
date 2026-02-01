import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const stories = [
  {
    title: 'Quota swing',
    body: 'Revenue pod hit 92% after two self-serve deals closed.',
    icon: '📈',
  },
  {
    title: 'NPS reply',
    body: 'Customer mentioned the new notification layout as a win.',
    icon: '💬',
  },
  {
    title: 'Infra patch',
    body: 'SRE deployed the edge cache fix safely.',
    icon: '🛠️',
  },
];

export function DriftWatcherNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-[#dbe7e0] bg-[#f5fbf7] p-8 text-[#0d3020] font-['Instrument_Sans']">
      <div className="grid gap-4 md:grid-cols-3">
        {stories.map((story) => (
          <article key={story.title} className="rounded-[26px] border border-[#c8e0d3] bg-white p-5">
            <div className="text-2xl">{story.icon}</div>
            <h3 className="mt-3 text-xl font-semibold">{story.title}</h3>
            <p className="text-sm text-[#3b6a54]">{story.body}</p>
            <button type="button" className="mt-4 text-xs text-[#3b6a54] underline">Open thread</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default DriftWatcherNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
