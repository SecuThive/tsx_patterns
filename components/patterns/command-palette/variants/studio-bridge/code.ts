import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const favorites = [
  { title: 'New storyboard scene', meta: 'Motion kit · Scene 04', shortcut: 'S' },
  { title: 'Apply frost theme', meta: 'Tokens library', shortcut: 'F' },
  { title: 'Log creative debt', meta: 'Linear · CREATIVE-108', shortcut: 'D' },
];

const categories = [
  {
    label: 'Templates',
    color: 'bg-[#fef3c7] text-[#78350f]',
    commands: [
      { title: 'Announcement hero', detail: 'Glass stack + KPIs' },
      { title: 'Ops review agenda', detail: 'Sticky sidebar spec' },
    ],
  },
  {
    label: 'People',
    color: 'bg-[#dbeafe] text-[#1d4ed8]',
    commands: [
      { title: 'Route to Maya Patel', detail: 'Content design lead' },
      { title: 'Invite Sound FX crew', detail: 'Vendor roster' },
    ],
  },
];

export function StudioBridgeCommandPalettePreview() {
  return (
    <section className="rounded-[32px] border border-[#f5e3c3] bg-[#fffaf3] p-8 text-[#1f1b15] font-['Sora']">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-[28px] border border-[#f3e2c7] bg-white p-6 shadow-[0_30px_60px_rgba(229,200,150,0.35)]">
          <p className="text-xs uppercase tracking-[0.45em] text-[#b88c52]">Studio bridge</p>
          <div className="mt-4 flex items-center gap-3 rounded-[20px] border border-[#f3e2c7] bg-[#fff6e7] px-4 py-3">
            <span className="text-xs uppercase tracking-[0.35em] text-[#b88c52]">Search</span>
            <input
              type="text"
              placeholder="Ask the palette"
              className="w-full bg-transparent text-lg font-semibold text-[#1f1b15] placeholder:text-[#c39e6c] focus:outline-none"
              readOnly
            />
            <span className="rounded-md border border-[#f6ddbc] px-3 py-1 text-xs text-[#b88c52]">⌘ K</span>
          </div>
          <div className="mt-4 grid gap-2 md:grid-cols-3">
            {favorites.map((fav) => (
              <div key={fav.title} className="rounded-2xl border border-[#f5e3c3] bg-[#fff8ec] p-3 text-sm">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{fav.title}</p>
                  <span className="rounded border border-[#f0d7ae] px-2 py-1 text-xs text-[#b88c52]">{fav.shortcut}</span>
                </div>
                <p className="text-xs text-[#8d7654]">{fav.meta}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((category) => (
            <div key={category.label} className="rounded-[26px] border border-[#f2e7d4] bg-white/80 p-5">
              <span className={\`inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.4em] \${category.color}\`}>
                {category.label}
              </span>
              <ul className="mt-4 space-y-3 text-sm">
                {category.commands.map((command) => (
                  <li key={command.title} className="rounded-2xl border border-[#f5e3c3] bg-[#fffaf3] p-3">
                    <p className="font-semibold">{command.title}</p>
                    <p className="text-xs text-[#776147]">{command.detail}</p>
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

export default StudioBridgeCommandPalettePreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
