import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const lenses = [
  {
    id: 'navigation',
    title: 'Navigation',
    commands: [
      { title: 'Go to insights deck', hint: '⌘ + 3', meta: 'Slides · Updated 1h ago' },
      { title: 'Open billing portal', hint: '⌘ + B', meta: 'Admin only' },
      { title: 'Jump to customer stories', hint: '⌘ + 7', meta: 'Content system' },
    ],
  },
  {
    id: 'actions',
    title: 'Actions',
    commands: [
      { title: 'Record spotlight', hint: '⌘ + R', meta: 'Starts the Loom template' },
      { title: 'Clone hero layout', hint: '⌘ + L', meta: 'Applies playbook tokens' },
      { title: 'Hand off to eng', hint: '⌥ + ⇧ + H', meta: 'Pushes a Linear ticket' },
    ],
  },
];

const pulses = [
  { label: 'Design sprint', state: 'live', color: 'text-pink-200' },
  { label: 'QA window', state: 'soon', color: 'text-cyan-200' },
  { label: 'Press lock', state: 'quiet', color: 'text-emerald-200' },
];

export function OrbitLensCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#080014] via-[#100428] to-[#040213] p-8 text-white font-['IBM_Plex_Sans']">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-[30px] border border-white/10 bg-white/5 p-6">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/50">
            <span>Orbit lens</span>
            <span className="text-white/70">Press K</span>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-[20px] border border-white/15 bg-black/50 px-4 py-3">
            <span className="text-sm text-white/60">⌘</span>
            <div className="h-6 w-px bg-white/10" />
            <input
              type="text"
              placeholder="Type a jump target"
              className="w-full bg-transparent text-lg font-semibold text-white placeholder:text-white/30 focus:outline-none"
              readOnly
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-white/60">
            {pulses.map((pulse) => (
              <span key={pulse.label} className="rounded-full border border-white/15 px-3 py-1 uppercase tracking-[0.35em]">
                <span className={pulse.color}>{pulse.state}</span>
                <span className="mx-2 text-white/30">•</span>
                {pulse.label}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {lenses.map((lens) => (
            <div key={lens.id} className="rounded-[26px] border border-white/10 bg-black/30 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.45em] text-white/60">{lens.title}</p>
                <span className="text-[11px] uppercase tracking-[0.3em] text-white/40">{lens.commands.length} results</span>
              </div>
              <div className="mt-3 space-y-3">
                {lens.commands.map((command) => (
                  <button
                    key={command.title}
                    type="button"
                    className="flex w-full items-center justify-between rounded-2xl border border-white/5 bg-gradient-to-r from-white/5 to-transparent px-4 py-3 text-left text-sm transition hover:border-white/40"
                  >
                    <div>
                      <p className="text-base font-semibold text-white">{command.title}</p>
                      <p className="text-xs text-white/60">{command.meta}</p>
                    </div>
                    <span className="rounded-md border border-white/20 px-3 py-1 text-xs text-white/70">{command.hint}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OrbitLensCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
