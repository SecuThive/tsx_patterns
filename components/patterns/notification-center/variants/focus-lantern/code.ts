import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const timeline = [
  {
    time: '08:45',
    title: 'Ops warmth check',
    description: 'CS lead noted volume spike in EMEA inbox.',
    owner: 'Ops lead',
  },
  {
    time: '11:10',
    title: 'Security digest',
    description: 'Weekly scan complete, patch window set.',
    owner: 'Security bot',
  },
  {
    time: '14:30',
    title: 'Product shout',
    description: 'Prototype approved for hero test.',
    owner: 'Design director',
  },
];

export function FocusLanternNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-[#d9ddff] bg-[#f4f5ff] p-8 text-[#13153a] font-['IBM_Plex_Sans']">
      <div className="mx-auto max-w-3xl">
        <header className="rounded-[28px] border border-[#c7ccff] bg-white p-6 shadow-[0_20px_50px_rgba(19,21,58,0.12)]">
          <p className="text-xs uppercase tracking-[0.45em] text-[#5d63c7]">Focus lantern</p>
          <p className="mt-2 text-sm text-[#5d63c7]">Latest notifications that influence leadership pacing.</p>
        </header>
        <ol className="mt-6 space-y-4">
          {timeline.map((entry, index) => (
            <li key={entry.time} className="relative rounded-[26px] border border-[#d9ddff] bg-white p-5">
              <span className="absolute left-5 top-5 text-xs font-semibold text-[#5d63c7]">{String(index + 1).padStart(2, '0')}</span>
              <div className="pl-12">
                <div className="flex flex-wrap items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.35em] text-[#5d63c7]">{entry.time}</p>
                  <span className="text-xs text-[#5d63c7]">{entry.owner}</span>
                </div>
                <h3 className="mt-2 text-xl font-semibold">{entry.title}</h3>
                <p className="text-sm text-[#4b4f93]">{entry.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default FocusLanternNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
