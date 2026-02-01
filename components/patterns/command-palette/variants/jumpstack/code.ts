import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const stack = [
  { title: 'Switch to CTO workspace', description: 'Load the ops-grade palette with incident macros.', icon: 'workspace' },
  { title: 'Open pattern library', description: 'Jump into the command center collection.', icon: 'library' },
  { title: 'Create follow up', description: 'Draft an async update for the launch pod.', icon: 'note' },
];

const secondary = [
  { label: 'Theme', value: 'Mirage' },
  { label: 'Latency', value: '23 ms' },
  { label: 'Cursor', value: 'Linking...' },
];

export function JumpstackCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-[#14141e] bg-[#030308] p-8 text-white font-['Space_Mono']">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#101022] to-[#050511] p-6">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.45em] text-white/50">
            <span>Jumpstack</span>
            <span className="rounded border border-white/20 px-2 py-1 text-[11px] text-white/70">⌘ K</span>
          </div>
          <div className="mt-4 space-y-4">
            {stack.map((item) => (
              <button
                key={item.title}
                type="button"
                className="flex w-full items-start gap-4 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-left transition hover:border-white/40"
              >
                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 text-[11px] uppercase tracking-[0.4em] text-white/70">
                  {item.icon.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <p className="text-base font-semibold">{item.title}</p>
                  <p className="text-xs text-white/60">{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {secondary.map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-black/30 p-4 text-center">
              <p className="text-xs uppercase tracking-[0.4em] text-white/50">{item.label}</p>
              <p className="mt-2 text-lg font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default JumpstackCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
