import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const phases = [
  { title: 'Discover', description: 'Collect context + owner notes', status: 'done' },
  { title: 'Design', description: 'Upload flows + config', status: 'active' },
  { title: 'Deploy', description: 'QA + approval routing', status: 'pending' },
  { title: 'Review', description: 'Recap + data share', status: 'locked' },
];

export function OrbitCheckpointFormPreview() {
  const currentIndex = 1;

  return (
    <section className="rounded-[32px] border border-white/15 bg-gradient-to-br from-[#050915] via-[#0a0f21] to-[#11182f] p-8 text-white font-['IBM_Plex_Sans']">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-white/50">Orbit checkpoint</p>
          <h2 className="text-3xl font-semibold">Guide the team through each orbit.</h2>
        </div>
        <span className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
          {\`Step \${currentIndex + 1} of \${phases.length}\`}
        </span>
      </header>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <form className="rounded-[28px] border border-white/10 bg-white/5 p-6 space-y-4">
          <label className="block text-xs uppercase tracking-[0.4em] text-white/60">
            Current milestone
            <input
              type="text"
              value="Design · Journey sync"
              readOnly
              className="mt-2 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white"
            />
          </label>
          <label className="block text-xs uppercase tracking-[0.4em] text-white/60">
            Owners
            <input
              type="text"
              value="Design + Ops"
              readOnly
              className="mt-2 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white"
            />
          </label>
          <label className="block text-xs uppercase tracking-[0.4em] text-white/60">
            Evidence attached
            <textarea
              className="mt-2 h-28 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white"
              defaultValue="Prototype link · Metrics doc"
              readOnly
            />
          </label>
          <div className="flex gap-3 text-sm">
            <button type="button" className="flex-1 rounded-2xl border border-white/20 px-4 py-2 text-white/80">Back</button>
            <button type="button" className="flex-1 rounded-2xl bg-white px-4 py-2 text-[#0a0f21]">Next orbit</button>
          </div>
        </form>
        <aside className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Phase map</p>
          <ul className="mt-4 space-y-3 text-sm">
            {phases.map((phase, index) => (
              <li key={phase.title} className={\`rounded-2xl border px-4 py-3 \${index === currentIndex ? 'border-white/40 bg-black/30' : 'border-white/10 bg-black/20'}\`}>
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-white">{phase.title}</p>
                  <span className="text-xs text-white/60">{phase.status}</span>
                </div>
                <p className="text-xs text-white/60">{phase.description}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default OrbitCheckpointFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
