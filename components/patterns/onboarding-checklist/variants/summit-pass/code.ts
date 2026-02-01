import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const checklist = [
  { title: 'Book onboarding summit pass', detail: 'Choose slot for leadership Q&A', status: 'Complete' },
  { title: 'Upload intro video', detail: 'Share 60s clip before live session', status: 'Active' },
  { title: 'Prep first lightning talk', detail: 'Sketch outline + slides', status: 'Pending' },
];

export function SummitPassOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-[#fdecd6] bg-[#fff8ef] p-8 text-[#3a210e] font-['Plus_Jakarta_Sans']">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-[#c7742f]">Summit pass</p>
          <h2 className="text-3xl font-semibold">Festival-style onboarding with show-and-tell moments.</h2>
        </div>
        <button type="button" className="rounded-2xl border border-[#f4cfa5] px-4 py-2 text-sm text-[#c7742f]">Download pass</button>
      </header>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {checklist.map((item) => (
          <article key={item.title} className="rounded-[26px] border border-[#f4cfa5] bg-white p-5">
            <p className="text-xs uppercase tracking-[0.4em] text-[#c7742f]">{item.status}</p>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            <p className="text-sm text-[#7a4b28]">{item.detail}</p>
            <div className="mt-4 flex gap-2 text-xs">
              <button type="button" className="flex-1 rounded-2xl border border-[#f4cfa5] px-3 py-1 text-[#c7742f]">Details</button>
              <button type="button" className="flex-1 rounded-2xl bg-[#c7742f] px-3 py-1 text-white">Mark done</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SummitPassOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
