import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const cues = [
  { title: 'Plan review sync', context: 'Calendar · 30 min hold', tag: 'Meeting' },
  { title: 'Share release note', context: 'Docs · Template ready', tag: 'Docs' },
  { title: 'Send vibe check survey', context: 'Research · Quick pulse', tag: 'Survey' },
];

const filters = ['Meetings', 'Docs', 'Research', 'People'];

export function RibbonCuesCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-[#ffecf0] bg-[#fff5f8] p-8 text-[#3d0b1e] font-['Plus_Jakarta_Sans']">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-[28px] border border-[#ffd6e3] bg-white p-6 shadow-[0_25px_60px_rgba(255,174,198,0.35)]">
          <p className="text-xs uppercase tracking-[0.45em] text-[#c73767]">Ribbon cues</p>
          <div className="mt-4 flex items-center gap-3 rounded-[20px] border border-[#ffc5d6] bg-[#fff2f6] px-4 py-3">
            <input
              type="text"
              placeholder="Need to..."
              className="w-full bg-transparent text-lg font-semibold text-[#3d0b1e] placeholder:text-[#c73767] focus:outline-none"
              readOnly
            />
            <span className="rounded-full border border-[#ffc5d6] px-3 py-1 text-xs text-[#c73767]">⌘ K</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <span key={filter} className="rounded-full border border-[#ffd6e3] bg-[#fff0f4] px-3 py-1 text-xs uppercase tracking-[0.35em] text-[#c73767]">
                {filter}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-3">
          {cues.map((cue) => (
            <button
              key={cue.title}
              type="button"
              className="flex w-full items-center justify-between rounded-[26px] border border-[#ffd6e3] bg-white px-5 py-4 text-left text-sm transition hover:border-[#ffb2cb]"
            >
              <div>
                <p className="text-base font-semibold text-[#3d0b1e]">{cue.title}</p>
                <p className="text-xs text-[#c73767]">{cue.context}</p>
              </div>
              <span className="rounded-full bg-[#fff5f8] px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-[#c73767]">{cue.tag}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RibbonCuesCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
