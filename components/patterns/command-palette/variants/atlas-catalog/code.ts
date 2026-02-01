import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const sections = [
  {
    title: 'Knowledge',
    commands: [
      { title: 'Research library', tag: 'Docs', meta: '73 assets' },
      { title: 'Runbook index', tag: 'Ops', meta: 'Last edit 3h ago' },
      { title: 'Metrics stories', tag: 'Data', meta: 'Updated daily' },
    ],
  },
  {
    title: 'People',
    commands: [
      { title: 'Ping launch director', tag: 'People', meta: 'On shift' },
      { title: 'Add reviewer', tag: 'Workflow', meta: 'Auto adds to tracker' },
      { title: 'Assign field note', tag: 'Research', meta: 'Pushes to Notion' },
    ],
  },
];

export function AtlasCatalogCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-[#d8e3ef] bg-[#f4f7fb] p-8 text-[#0f1f32] font-['Inter']">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="rounded-[28px] border border-[#d6e2f1] bg-white p-6 shadow-[0_30px_60px_rgba(15,31,50,0.12)]">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs uppercase tracking-[0.45em] text-[#4c5f78]">Atlas catalog</p>
            <span className="rounded-full bg-[#eef2fb] px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-[#4c5f78]">Unified index</span>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-[20px] border border-[#cbd8eb] bg-[#f6f8fc] px-4 py-3">
            <input
              type="text"
              placeholder="Search docs, people, and macros"
              className="w-full bg-transparent text-lg font-semibold text-[#0f1f32] placeholder:text-[#5c6f8b] focus:outline-none"
              readOnly
            />
            <span className="rounded-lg border border-[#d6e2f1] px-3 py-1 text-xs text-[#4c5f78]">⌘ K</span>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <div key={section.title} className="rounded-[26px] border border-[#d6e2f1] bg-white p-5">
              <p className="text-xs uppercase tracking-[0.4em] text-[#4c5f78]">{section.title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {section.commands.map((command) => (
                  <li key={command.title} className="flex items-center justify-between rounded-2xl border border-[#e4ecf6] bg-[#f7f9fd] p-3">
                    <div>
                      <p className="font-semibold text-[#0f1f32]">{command.title}</p>
                      <p className="text-xs text-[#5c6f8b]">{command.meta}</p>
                    </div>
                    <span className="rounded-full bg-[#eef2fb] px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-[#4c5f78]">{command.tag}</span>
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

export default AtlasCatalogCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
