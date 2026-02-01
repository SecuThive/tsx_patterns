import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const groups = [
  {
    label: 'Workspace',
    color: 'from-cyan-400 to-blue-500',
    commands: [
      { title: 'Create launch doc', shortcut: '⌘ + N', description: 'Spin up the latest template with owner slots.' },
      { title: 'Jump to approvals', shortcut: '⇧ + A', description: 'Open the review tracker inside Notion.' },
      { title: 'Share with exec channel', shortcut: '⌘ + ↵', description: 'Draft an announcement in the exec room.' },
    ],
  },
  {
    label: 'Systems',
    color: 'from-emerald-400 to-lime-500',
    commands: [
      { title: 'Trigger on-call kit', shortcut: '⌥ + O', description: 'Ping observers and prep the incident doc.' },
      { title: 'Switch data source', shortcut: '⌘ + D', description: 'Swap metrics to the sandbox warehouse.' },
      { title: 'Toggle focus mode', shortcut: '⌘ + .', description: 'Dim notifications for 30 minutes.' },
    ],
  },
];

const recents = [
  { title: 'Open ritual map', timestamp: '2m ago', accent: 'bg-cyan-400/20 text-cyan-200' },
  { title: 'Invite Priya to canvas', timestamp: '12m ago', accent: 'bg-blue-400/20 text-blue-200' },
  { title: 'Review ops ledger', timestamp: '26m ago', accent: 'bg-purple-400/20 text-purple-200' },
];

export function QuickTraceCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-white/15 bg-gradient-to-br from-[#030711] via-[#081628] to-[#030711] p-8 text-white font-['Space_Grotesk']">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_40px_70px_rgba(3,10,25,0.55)]">
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">Quick Trace</p>
          <div className="mt-4 flex items-center gap-3 rounded-[18px] border border-white/10 bg-black/40 px-4 py-3">
            <span className="text-xs uppercase tracking-[0.45em] text-white/50">Search</span>
            <input
              type="text"
              placeholder="Find commands"
              className="w-full bg-transparent text-base font-semibold text-white placeholder:text-white/40 focus:outline-none"
              readOnly
            />
            <span className="rounded-xl border border-white/20 px-2 py-1 text-[11px] text-white/70">⌘ K</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/60">
            {['Actions', 'People', 'Systems'].map((chip) => (
              <span key={chip} className="rounded-full border border-white/15 px-3 py-1 uppercase tracking-[0.35em]">
                {chip}
              </span>
            ))}
          </div>
        </header>
        <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-4">
            {groups.map((group) => (
              <div key={group.label} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.45em] text-white/60">{group.label}</p>
                  <span className="text-[11px] uppercase tracking-[0.3em] text-white/40">{group.commands.length} commands</span>
                </div>
                <div className="mt-3 space-y-2">
                  {group.commands.map((command) => (
                    <button
                      key={command.title}
                      type="button"
                      className="flex w-full items-start justify-between rounded-2xl border border-white/5 bg-black/30 px-3 py-3 text-left text-sm transition hover:border-white/30"
                    >
                      <div>
                        <p className="font-semibold text-white">{command.title}</p>
                        <p className="text-xs text-white/60">{command.description}</p>
                      </div>
                      <span className="text-xs text-white/50">{command.shortcut}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <aside className="rounded-[24px] border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-4">
            <p className="text-xs uppercase tracking-[0.45em] text-white/60">Recent</p>
            <ul className="mt-3 space-y-3 text-sm">
              {recents.map((item) => (
                <li key={item.title} className="rounded-2xl border border-white/10 bg-black/40 p-3">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-xs text-white/50">{item.timestamp}</p>
                  <span className={\`mt-2 inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.35em] \${item.accent}\`}>
                    pinned
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default QuickTraceCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
