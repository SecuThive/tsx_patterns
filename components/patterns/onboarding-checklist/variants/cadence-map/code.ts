import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const schedule = [
  { day: 'Day 1', title: 'Kickoff sync', meta: 'Meet mentor + buddy', status: 'Done' },
  { day: 'Day 2', title: 'Systems lab', meta: 'Spin up sandbox', status: 'Active' },
  { day: 'Day 3', title: 'Story capture', meta: 'Interview GTM lead', status: 'Pending' },
];

export function CadenceMapOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-[#e5ecff] bg-[#f6f7ff] p-8 text-[#121642] font-['Sora']">
      <div className="space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[#5a63c8]">Cadence map</p>
            <h2 className="text-3xl font-semibold">Timeline-first onboarding board.</h2>
          </div>
          <button type="button" className="rounded-2xl border border-[#d2d9ff] px-4 py-2 text-sm text-[#5a63c8]">Export week plan</button>
        </header>
        <div className="grid gap-4 md:grid-cols-3">
          {schedule.map((stop) => (
            <article key={stop.day} className="rounded-[26px] border border-[#d2d9ff] bg-white p-5 shadow-[0_20px_45px_rgba(90,99,200,0.15)]">
              <p className="text-xs uppercase tracking-[0.45em] text-[#5a63c8]">{stop.day}</p>
              <h3 className="mt-2 text-xl font-semibold">{stop.title}</h3>
              <p className="text-sm text-[#3d4277]">{stop.meta}</p>
              <span className="mt-4 inline-flex rounded-full border border-[#d2d9ff] px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-[#5a63c8]">{stop.status}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CadenceMapOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
