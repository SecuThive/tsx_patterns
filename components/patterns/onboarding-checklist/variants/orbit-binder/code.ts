import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const orbits = [
  { phase: 'Ignite', description: 'Meet sponsors + confirm mission', done: true },
  { phase: 'Align', description: 'Pair with mentor and buddy', done: false },
  { phase: 'Operate', description: 'Ship first narrative', done: false },
];

export function OrbitBinderOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#05010c] via-[#0d0f1e] to-[#181b32] p-8 text-white font-['IBM_Plex_Sans']">
      <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
        <aside className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.45em] text-white/60">Orbit binder</p>
          <p className="mt-2 text-sm text-white/70">Four-phase onboarding anchored by cosmic tokens.</p>
          <div className="mt-4 space-y-3">
            {orbits.map((orbit) => (
              <div key={orbit.phase} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                <span className={\`flex h-8 w-8 items-center justify-center rounded-full \${orbit.done ? 'bg-emerald-400/20 text-emerald-100' : 'border border-white/20 text-white/70'}\`}> {orbit.done ? '✓' : '→'} </span>
                <div>
                  <p className="text-sm font-semibold">{orbit.phase}</p>
                  <p className="text-xs text-white/60">{orbit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
        <form className="rounded-[28px] border border-white/10 bg-white/5 p-6 space-y-4">
          <label className="block text-xs uppercase tracking-[0.4em] text-white/60">
            Current milestone
            <input
              type="text"
              value="Align · Mentor sync"
              readOnly
              className="mt-2 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-white"
            />
          </label>
          <label className="block text-xs uppercase tracking-[0.4em] text-white/60">
            Evidence
            <textarea
              className="mt-2 h-28 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white"
              placeholder="Link doc or recording"
              readOnly
            />
          </label>
          <div className="flex gap-3 text-sm">
            <button type="button" className="flex-1 rounded-2xl border border-white/20 px-4 py-2 text-white/80">Pause orbit</button>
            <button type="button" className="flex-1 rounded-2xl bg-white px-4 py-2 text-[#0d0f1e]">Advance</button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default OrbitBinderOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
