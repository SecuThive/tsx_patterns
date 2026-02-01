import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const channels = [
  {
    label: 'Product pulses',
    count: 4,
    color: 'from-cyan-400/20 to-blue-200/10',
    notes: [
      { title: 'Launch blocker lifted', detail: 'Legal approved copy for residency note.' },
      { title: 'QA reminder', detail: 'Devices lab unlocks at 14:00 PT.' },
    ],
  },
  {
    label: 'Team signals',
    count: 3,
    color: 'from-amber-400/30 to-rose-200/10',
    notes: [
      { title: 'Ops brief scheduled', detail: 'Deck shared with exec slate.' },
      { title: 'Field note incoming', detail: 'AE dropped 3 clips in the channel.' },
    ],
  },
];

export function PulseDrawerNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-[#d8f3ff] bg-[#f4fbff] p-8 text-[#052334] font-['Sora']">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-[28px] border border-[#c6e9fb] bg-white p-6 shadow-[0_25px_60px_rgba(5,35,52,0.08)]">
          <p className="text-xs uppercase tracking-[0.45em] text-[#3d6b82]">Pulse drawer</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <input
              type="text"
              placeholder="Filter notifications"
              className="flex-1 rounded-2xl border border-[#c6e9fb] bg-[#f1f8fd] px-4 py-2 text-sm text-[#052334] placeholder:text-[#3d6b82] focus:outline-none"
              readOnly
            />
            <button type="button" className="rounded-2xl border border-[#c6e9fb] px-4 py-2 text-sm text-[#052334] hover:border-[#82c9e9]">
              Pause noise
            </button>
          </div>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {channels.map((channel) => (
            <article key={channel.label} className={\`rounded-[26px] border border-[#c6e9fb] bg-gradient-to-br \${channel.color} p-5\`}>
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.45em] text-[#3d6b82]">{channel.label}</p>
                <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-[#3d6b82]">{channel.count}</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[#052334]">
                {channel.notes.map((note) => (
                  <li key={note.title} className="rounded-2xl border border-white/60 bg-white/80 p-4">
                    <p className="text-base font-semibold">{note.title}</p>
                    <p className="text-xs text-[#3d6b82]">{note.detail}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PulseDrawerNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
