import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const suggestions = [
  { title: 'Launch calm mode', detail: 'Hides noisy rows across the dashboard' },
  { title: 'Reveal hidden actions', detail: 'Shows legacy automation toggles' },
  { title: 'Trace billing sync', detail: 'Follows the webhook pipeline' },
];

export function GhostMenuCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#050505] p-8 text-white font-['Clash_Display']">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-6">
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">Ghost menu</p>
          <div className="mt-4 flex items-center gap-3 rounded-[20px] border border-white/15 bg-black/40 px-4 py-3">
            <span className="text-xs text-white/60">Ask</span>
            <input
              type="text"
              placeholder="Surface hidden powers"
              className="w-full bg-transparent text-2xl font-semibold text-white placeholder:text-white/30 focus:outline-none"
              readOnly
            />
            <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">⌘ K</span>
          </div>
        </div>
        <div className="space-y-3">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.title}
              type="button"
              className="flex w-full items-center justify-between rounded-[26px] border border-white/10 bg-black/30 px-5 py-4 text-left text-sm transition hover:border-white/40"
            >
              <div>
                <p className="text-lg font-semibold">{suggestion.title}</p>
                <p className="text-xs text-white/60">{suggestion.detail}</p>
              </div>
              <div className="text-right text-xs text-white/50">
                <p>Ghost</p>
                <p>Actions</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GhostMenuCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
