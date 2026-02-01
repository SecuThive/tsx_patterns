import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const entries = [
  { title: 'Route escalation', description: 'Hand to leadership desk', score: 'Hot' },
  { title: 'Kick off sync', description: 'Prep speaker cards', score: 'Warm' },
  { title: 'Send gallery pack', description: 'Bundle assets for press', score: 'Ready' },
];

export function FocusHaloCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-[#d4d8ff] bg-[#eef0ff] p-8 text-[#13153a] font-['Neue_Montreal']">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-[26px] border border-[#c1c7ff] bg-white p-6 shadow-[0_25px_60px_rgba(19,21,58,0.18)]">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.45em] text-[#5a63c8]">Focus halo</p>
            <span className="rounded-lg border border-[#d4d8ff] px-3 py-1 text-xs text-[#5a63c8]">⌘ K</span>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-[18px] border border-[#d4d8ff] bg-[#f5f6ff] px-4 py-3">
            <input
              type="text"
              placeholder="Summon a play"
              className="w-full bg-transparent text-lg font-semibold text-[#13153a] placeholder:text-[#7b82d7] focus:outline-none"
              readOnly
            />
            <span className="text-xs uppercase tracking-[0.35em] text-[#7b82d7]">Context aware</span>
          </div>
        </div>
        <div className="space-y-3">
          {entries.map((entry) => (
            <button
              key={entry.title}
              type="button"
              className="flex w-full items-center justify-between rounded-[24px] border border-[#d4d8ff] bg-white px-5 py-4 text-left text-sm transition hover:border-[#b6bcff]"
            >
              <div>
                <p className="text-base font-semibold">{entry.title}</p>
                <p className="text-xs text-[#5a63c8]">{entry.description}</p>
              </div>
              <span className="rounded-full bg-[#eef0ff] px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-[#5a63c8]">{entry.score}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FocusHaloCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
