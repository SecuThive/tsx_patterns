import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const chapters = [
  { id: '01', title: 'Field introduction', notes: 'Meet GTM scouts and hear three wins.' },
  { id: '02', title: 'Workflow immersion', notes: 'Shadow live note capture.' },
  { id: '03', title: 'Debrief + recording', notes: 'Share lessons with mentor.' },
];

export function ScoutPlaybookOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-[#dff6ff] bg-gradient-to-br from-[#f8feff] to-[#e9f6ff] p-8 text-[#053145] font-['Space_Grotesk']">
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="w-full rounded-[28px] border border-[#c8eaf7] bg-white/80 p-6 lg:max-w-sm">
          <p className="text-xs uppercase tracking-[0.5em] text-[#2f6f8b]">Scout playbook</p>
          <p className="mt-2 text-sm text-[#2f6f8b]">Three chapters, one ritual.</p>
          <div className="mt-4 space-y-2 text-sm">
            <button type="button" className="w-full rounded-2xl border border-[#c8eaf7] px-4 py-2">Share recap</button>
            <button type="button" className="w-full rounded-2xl border border-[#c8eaf7] px-4 py-2">Assign buddy</button>
          </div>
        </aside>
        <div className="flex-1 space-y-4">
          {chapters.map((chapter) => (
            <article key={chapter.id} className="rounded-[28px] border border-[#c8eaf7] bg-white/80 px-6 py-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.45em] text-[#2f6f8b]">
                <span>{chapter.id}</span>
                <span>Due · 24h</span>
              </div>
              <h3 className="mt-2 text-2xl font-semibold">{chapter.title}</h3>
              <p className="text-sm text-[#2f5b6d]">{chapter.notes}</p>
              <div className="mt-4 flex gap-3 text-sm">
                <button type="button" className="rounded-2xl border border-[#c8eaf7] px-4 py-2 text-[#2f6f8b]">Open brief</button>
                <button type="button" className="rounded-2xl bg-[#053145] px-4 py-2 text-white">Complete</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ScoutPlaybookOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
