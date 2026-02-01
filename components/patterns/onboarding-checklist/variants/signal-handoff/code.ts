import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const items = [
  { label: 'Security orientation', time: '09:00', status: 'Complete' },
  { label: 'Platform sandbox', time: '11:30', status: 'Awaiting sign-off' },
  { label: 'Customer story brief', time: '15:00', status: 'In progress' },
];

export function SignalHandoffOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#050608] p-8 text-white font-['IBM_Plex_Sans']">
      <header className="rounded-[28px] border border-white/10 bg-white/5 p-6">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Signal handoff</p>
        <p className="mt-2 text-sm text-white/70">Ops console that pipes real-time onboarding tasks with acknowledgement buttons.</p>
      </header>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.label} className="rounded-[26px] border border-white/10 bg-white/5 px-5 py-4">
              <div className="flex flex-wrap items-center justify-between text-xs uppercase tracking-[0.4em] text-white/50">
                <span>{item.time}</span>
                <span>{item.status}</span>
              </div>
              <p className="mt-2 text-xl font-semibold">{item.label}</p>
              <div className="mt-3 flex gap-3 text-xs">
                <button type="button" className="rounded-2xl border border-white/20 px-4 py-2 text-white/80">Details</button>
                <button type="button" className="rounded-2xl bg-white px-4 py-2 text-[#050608]">Acknowledge</button>
              </div>
            </li>
          ))}
        </ul>
        <aside className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-sm text-white/70">
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Escalation</p>
          <p className="mt-2">If a task stays untouched beyond two hours, a pulse is sent to the mentor channel.</p>
          <div className="mt-4 space-y-3">
            {['Slack · #onboarding-lab', 'Pager · Ops lead', 'Docs · Welcome kit'].map((line) => (
              <div key={line} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">{line}</div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default SignalHandoffOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
