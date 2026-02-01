import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const steps = [
  { name: 'Overview', time: '2 min', status: 'done' },
  { name: 'Agenda', time: '4 min', status: 'active' },
  { name: 'Speakers', time: '3 min', status: 'pending' },
];

const agenda = [
  { slot: 'Session 01', title: 'Kickoff + context', owner: 'Host team' },
  { slot: 'Session 02', title: 'Product demo', owner: 'Design' },
  { slot: 'Session 03', title: 'Finance Q&A', owner: 'FP&A' },
];

export function SummitPlannerFormPreview() {
  return (
    <section className="rounded-[32px] border border-[#ffe4f3] bg-[#fff5fb] p-8 text-[#3b1031] font-['Plus_Jakarta_Sans']">
      <div className="space-y-6">
        <header className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.45em] text-[#c23c8c]">
          {steps.map((step) => (
            <span key={step.name} className={\`rounded-full px-4 py-2 \${step.status === 'active' ? 'bg-[#c23c8c] text-white' : 'border border-[#f6c6e1] text-[#c23c8c]'}\`}>
              {step.name}
            </span>
          ))}
        </header>
        <div className="grid gap-6 lg:grid-cols-[1fr,0.9fr]">
          <form className="rounded-[28px] border border-[#f6c6e1] bg-white p-6 space-y-4">
            <label className="block text-xs uppercase tracking-[0.4em] text-[#c23c8c]">
              Session goal
              <input
                type="text"
                placeholder="Prep finance + GTM for summit"
                className="mt-2 w-full rounded-2xl border border-[#f6c6e1] bg-[#fff5fb] px-4 py-3 text-sm"
                readOnly
              />
            </label>
            <label className="block text-xs uppercase tracking-[0.4em] text-[#c23c8c]">
              Required outputs
              <textarea
                className="mt-2 h-28 w-full rounded-2xl border border-[#f6c6e1] bg-[#fff5fb] px-4 py-3 text-sm"
                defaultValue="Agenda, speaker list, exec Q&A notes"
                readOnly
              />
            </label>
            <div className="flex gap-3 text-sm">
              <button type="button" className="flex-1 rounded-2xl border border-[#f6c6e1] px-4 py-2 text-[#c23c8c]">Back</button>
              <button type="button" className="flex-1 rounded-2xl bg-[#c23c8c] px-4 py-2 text-white">Continue</button>
            </div>
          </form>
          <aside className="rounded-[28px] border border-[#f6c6e1] bg-white p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-[#c23c8c]">Agenda draft</p>
            <ul className="mt-4 space-y-3 text-sm">
              {agenda.map((item) => (
                <li key={item.slot} className="rounded-2xl border border-[#f6c6e1] bg-[#fff5fb] px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.4em] text-[#c23c8c]">{item.slot}</p>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-xs text-[#a03d76]">{item.owner}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default SummitPlannerFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
