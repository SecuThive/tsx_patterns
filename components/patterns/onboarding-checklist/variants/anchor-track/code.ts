import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const tasks = [
  { title: 'Add territory doc to workspace', owner: 'You', status: 'In progress' },
  { title: 'Record intro video', owner: 'Mentor', status: 'Waiting' },
  { title: 'Join finance primer', owner: 'Finance', status: 'Scheduled' },
];

export function AnchorTrackOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-[#e6f0ff] bg-[#f8fbff] p-8 text-[#0e2544] font-['Inter']">
      <div className="grid gap-6 lg:grid-cols-[1fr,0.8fr]">
        <form className="rounded-[28px] border border-[#d6e4fb] bg-white p-6 space-y-4">
          <p className="text-xs uppercase tracking-[0.45em] text-[#5a6f9c]">Anchor track</p>
          {tasks.map((task) => (
            <label key={task.title} className="flex items-start gap-3 rounded-2xl border border-[#e6f0ff] px-4 py-3">
              <input type="checkbox" checked={task.status === 'In progress'} readOnly className="mt-1" />
              <div>
                <p className="text-base font-semibold text-[#0e2544]">{task.title}</p>
                <p className="text-xs text-[#5a6f9c]">Owner · {task.owner} · {task.status}</p>
              </div>
            </label>
          ))}
          <div className="flex gap-3 text-sm">
            <button type="button" className="flex-1 rounded-2xl border border-[#d6e4fb] px-4 py-2 text-[#5a6f9c]">Add task</button>
            <button type="button" className="flex-1 rounded-2xl bg-[#0e2544] px-4 py-2 text-white">Share board</button>
          </div>
        </form>
        <aside className="rounded-[28px] border border-[#d6e4fb] bg-white p-6 text-sm text-[#30507a]">
          <p className="text-xs uppercase tracking-[0.4em] text-[#5a6f9c]">Key docs</p>
          <ul className="mt-3 space-y-3">
            {['Territory map', 'Narrative doc', 'Finance primer'].map((doc) => (
              <li key={doc} className="flex items-center justify-between rounded-2xl border border-[#e6f0ff] px-3 py-2">
                <span>{doc}</span>
                <button type="button" className="text-xs text-[#5a6f9c]">View</button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default AnchorTrackOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
