import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const baton = [
  { title: 'Kickoff briefing', owner: 'Ops lead', status: 'Delivered' },
  { title: 'Data room access', owner: 'IT', status: 'Waiting' },
  { title: 'Playbook tour', owner: 'Mentor', status: 'Scheduled' },
];

export function OpsBatonOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-[#dff1ff] bg-[#f4f9ff] p-8 text-[#061f33] font-['Inter']">
      <div className="grid gap-6 lg:grid-cols-[1fr,0.8fr]">
        <div className="space-y-4">
          {baton.map((entry) => (
            <article key={entry.title} className="rounded-[26px] border border-[#d0e6fb] bg-white px-5 py-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-[#5a7aa0]">
                <span>{entry.owner}</span>
                <span>{entry.status}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold">{entry.title}</h3>
              <div className="mt-3 flex gap-2 text-xs text-[#5a7aa0]">
                <button type="button" className="rounded-full border border-[#d0e6fb] px-3 py-1">Notes</button>
                <button type="button" className="rounded-full border border-[#d0e6fb] px-3 py-1">Remind</button>
              </div>
            </article>
          ))}
        </div>
        <aside className="rounded-[28px] border border-[#d0e6fb] bg-white p-6 text-sm text-[#3b5675]">
          <p className="text-xs uppercase tracking-[0.4em] text-[#5a7aa0]">handoff lane</p>
          <p className="mt-2">Each card tracks who currently holds the baton. Tap remind to nudge owners.</p>
          <div className="mt-4 space-y-2">
            {['Ops channel', 'Mentor DM', 'Analytics vault'].map((item) => (
              <div key={item} className="rounded-2xl border border-[#dff1ff] px-4 py-3">{item}</div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default OpsBatonOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
