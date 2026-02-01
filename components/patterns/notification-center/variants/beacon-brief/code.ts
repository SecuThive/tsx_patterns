import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const brief = [
  {
    name: 'Ops beacon',
    summary: 'Incident notes ready for review.',
    owner: 'Ops crew',
    eta: 'Now',
  },
  {
    name: 'Product beacon',
    summary: 'Prototype feedback needed before standup.',
    owner: 'Design',
    eta: '40m',
  },
  {
    name: 'Exec beacon',
    summary: 'Prepare talking points for analyst call.',
    owner: 'Comms',
    eta: '2h',
  },
];

export function BeaconBriefNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#03040b] p-8 text-white font-['IBM_Plex_Sans']">
      <div className="mx-auto max-w-4xl space-y-4">
        {brief.map((item) => (
          <article key={item.name} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.45em] text-white/60">{item.owner}</p>
                <h3 className="text-2xl font-semibold">{item.name}</h3>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">{item.eta}</span>
            </div>
            <p className="mt-2 text-sm text-white/70">{item.summary}</p>
            <div className="mt-4 flex gap-2 text-xs text-white/60">
              <button type="button" className="rounded-full border border-white/20 px-4 py-1.5">Open</button>
              <button type="button" className="rounded-full border border-white/20 px-4 py-1.5">Delegate</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BeaconBriefNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
