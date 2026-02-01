import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const steps = [
  { title: 'Requester', status: 'done' },
  { title: 'Assets', status: 'current' },
  { title: 'Review', status: 'next' },
  { title: 'Transfer', status: 'locked' },
];

const assets = [
  { name: 'Product deck', status: 'Uploaded' },
  { name: 'Budget sheet', status: 'Pending' },
  { name: 'Motion preview', status: 'Uploaded' },
];

export function HaloTransferFormPreview() {
  return (
    <section className="rounded-[32px] border border-[#f3e1ff] bg-gradient-to-br from-[#fdf4ff] to-[#f2f7ff] p-8 text-[#2c0f3f] font-['Space_Grotesk']">
      <div className="space-y-6">
        <header className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.45em] text-[#7d3eb0]">
          {steps.map((step) => (
            <span key={step.title} className={\`rounded-full px-3 py-1 \${step.status === 'current' ? 'bg-[#7d3eb0] text-white' : 'border border-[#e8d6ff] text-[#7d3eb0]'}\`}>
              {step.title}
            </span>
          ))}
        </header>
        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <form className="rounded-[28px] border border-[#ead8ff] bg-white/80 p-6 space-y-4">
            <label className="block text-xs uppercase tracking-[0.4em] text-[#7d3eb0]">
              Asset summary
              <textarea
                className="mt-2 h-28 w-full rounded-2xl border border-[#ead8ff] bg-[#f8f2ff] px-4 py-3 text-sm"
                defaultValue="Deck, motion, and budget files attached for PMM handoff."
                readOnly
              />
            </label>
            <label className="block text-xs uppercase tracking-[0.4em] text-[#7d3eb0]">
              Approver
              <input
                type="text"
                value="Morgan · Brand studio"
                readOnly
                className="mt-2 w-full rounded-2xl border border-[#ead8ff] bg-[#f8f2ff] px-4 py-3 text-sm"
              />
            </label>
            <div className="flex gap-3 text-sm">
              <button type="button" className="flex-1 rounded-2xl border border-[#ead8ff] px-4 py-2 text-[#7d3eb0]">Back</button>
              <button type="button" className="flex-1 rounded-2xl bg-[#7d3eb0] px-4 py-2 text-white">Send assets</button>
            </div>
          </form>
          <aside className="rounded-[28px] border border-[#ead8ff] bg-white/90 p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-[#7d3eb0]">Attachments</p>
            <ul className="mt-4 space-y-3 text-sm">
              {assets.map((asset) => (
                <li key={asset.name} className="flex items-center justify-between rounded-2xl border border-[#ead8ff] bg-[#f8f2ff] px-4 py-3">
                  <div>
                    <p className="font-semibold">{asset.name}</p>
                    <p className="text-xs text-[#7d3eb0]">{asset.status}</p>
                  </div>
                  <button type="button" className="text-xs text-[#7d3eb0] underline">Review</button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default HaloTransferFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
