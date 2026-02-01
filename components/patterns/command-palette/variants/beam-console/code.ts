import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const panes = [
  {
    title: 'Automation',
    commands: [
      { title: 'Start status sync', detail: 'Pins the latest metrics to Slack' },
      { title: 'Rotate credentials', detail: 'Creates a short lived token' },
      { title: 'Enable safety net', detail: 'Adds approvals for risky plays' },
    ],
  },
  {
    title: 'Insights',
    commands: [
      { title: 'Compare cohorts', detail: 'Opens the analytics diff view' },
      { title: 'Playback transcript', detail: 'Loads the highlight reel' },
      { title: 'Surface anomalies', detail: 'Filters sensors above threshold' },
    ],
  },
];

export function BeamConsoleCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-[#1a1a1a] bg-[#020202] p-8 text-white font-['Space_Grotesk']">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-r from-[#161616] to-[#050505] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.45em] text-white/60">
            <span>Beam console</span>
            <span className="rounded border border-white/20 px-3 py-1 text-white/70">⌘ K</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {['Automations', 'Insights', 'Safety'].map((chip) => (
              <span key={chip} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-2 text-center text-xs uppercase tracking-[0.35em] text-white/60">
                {chip}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {panes.map((pane) => (
            <div key={pane.title} className="rounded-[28px] border border-white/10 bg-[#060606] p-5">
              <p className="text-xs uppercase tracking-[0.4em] text-white/50">{pane.title}</p>
              <div className="mt-4 space-y-3">
                {pane.commands.map((command) => (
                  <button
                    key={command.title}
                    type="button"
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-left text-sm transition hover:border-white/40"
                  >
                    <p className="text-base font-semibold">{command.title}</p>
                    <p className="text-xs text-white/50">{command.detail}</p>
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

export default BeamConsoleCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
