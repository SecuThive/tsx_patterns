import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const queues = [
  {
    label: 'Support rituals',
    icon: 'SR',
    commands: [
      { title: 'Escalate to enterprise desk', detail: 'Assign Rina + ops note' },
      { title: 'Log macro idea', detail: 'Save snippet for doc team' },
      { title: 'Share playback clip', detail: 'Attaches the latest Loom' },
    ],
  },
  {
    label: 'Community',
    icon: 'CM',
    commands: [
      { title: 'Post roadmap teaser', detail: 'Draft for champions channel' },
      { title: 'Invite beta cohort', detail: '20 seats remaining' },
      { title: 'Archive quiet space', detail: 'Moves it to history' },
    ],
  },
];

export function EchoScoutCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-[#1d2b3a] bg-[#050d17] p-8 text-white font-['General_Sans']">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-[28px] border border-white/10 bg-[#071627] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-white/50">Echo scout</p>
              <p className="text-sm text-white/60">Route tickets, macros, and community cues without touching the mouse.</p>
            </div>
            <span className="rounded-xl border border-white/20 px-3 py-1 text-xs text-white/60">⌘ K</span>
          </div>
          <div className="mt-4 rounded-[20px] border border-white/15 bg-black/30 px-4 py-3 text-sm text-white/60">
            <span className="text-white/80">Typing:</span> escalate priority requests...
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {queues.map((queue) => (
            <div key={queue.label} className="rounded-[26px] border border-white/10 bg-gradient-to-br from-[#0d2336] to-[#081422] p-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 text-xs uppercase tracking-[0.35em] text-white/70">
                  {queue.icon}
                </span>
                <p className="text-xs uppercase tracking-[0.45em] text-white/60">{queue.label}</p>
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                {queue.commands.map((command) => (
                  <li key={command.title} className="rounded-2xl border border-white/10 bg-black/30 p-3">
                    <p className="text-base font-semibold">{command.title}</p>
                    <p className="text-xs text-white/60">{command.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EchoScoutCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
