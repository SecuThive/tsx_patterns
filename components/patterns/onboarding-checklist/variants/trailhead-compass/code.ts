import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const checklist = [
  { label: 'Systems access granted', detail: 'SSO + sandbox invites sent', status: 'complete' },
  { label: 'Meet the rituals', detail: 'Watch launch room walkthrough', status: 'current' },
  { label: 'Shadow a call', detail: 'Join Thursday ops sync', status: 'pending' },
];

const resources = ['Launch playbook.pdf', 'Brand voice board', 'Incident crib sheet'];

export function TrailheadCompassOnboardingPreview() {
  const progress = 42;

  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#04070f] via-[#0b1430] to-[#0f1f3f] p-8 text-white font-['Space_Grotesk']">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.55em] text-white/50">Trailhead compass</p>
          <h2 className="text-3xl font-semibold">Map each checkpoint and keep momentum obvious.</h2>
        </div>
        <span className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/70">Week 1</span>
      </header>
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs text-white/60">
          <p>Completion</p>
          <p>{progress}%</p>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: \`\${progress}%\` }} />
        </div>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <ol className="space-y-4">
          {checklist.map((item) => (
            <li key={item.label} className="rounded-[26px] border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/60">
                <span>{item.status}</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-[11px] text-white/70">
                  {item.status === 'complete' ? '✓' : item.status === 'current' ? '→' : '…'}
                </span>
              </div>
              <h3 className="mt-2 text-xl font-semibold">{item.label}</h3>
              <p className="text-sm text-white/70">{item.detail}</p>
            </li>
          ))}
        </ol>
        <aside className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-sm text-white/70">
          <p className="text-xs uppercase tracking-[0.45em] text-white/50">Resources</p>
          <ul className="mt-3 space-y-3">
            {resources.map((resource) => (
              <li key={resource} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                <span>{resource}</span>
                <button type="button" className="text-xs text-white/60 underline">Open</button>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-3 text-xs">
            <button type="button" className="flex-1 rounded-2xl border border-white/15 px-4 py-2 text-white/80">Share progress</button>
            <button type="button" className="flex-1 rounded-2xl bg-white px-4 py-2 text-[#0b1430]">Mark ritual done</button>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default TrailheadCompassOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
