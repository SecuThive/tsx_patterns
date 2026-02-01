import { compileMDX } from 'next-mdx-remote/rsc';

import { legalMdxComponents } from '@/components/legal/legal-mdx';
import { loadMdxDocument } from '@/lib/mdx';

const formatUpdatedDate = (value: unknown) => {
  if (typeof value !== 'string') return '2026-02-01';
  try {
    return new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long' }).format(new Date(value));
  } catch (error) {
    console.warn('[terms] failed to format date', error);
    return value;
  }
};

export const metadata = {
  title: 'Terms of Service | TSX Patterns',
  description: 'Understand the MIT License coverage, acceptable use, and liability limits for tsx-patterns.com.',
};

export default async function TermsPage() {
  const doc = await loadMdxDocument('legal/terms.mdx');
  const { content } = await compileMDX({
    source: doc.content,
    components: legalMdxComponents,
    options: { parseFrontmatter: false },
  });

  const updatedLabel = formatUpdatedDate(doc.frontmatter.updated ?? '2026-02-01');

  return (
    <main className="space-y-10">
      <header className="space-y-3 border-b border-white/10 pb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">Terms</p>
        <h1 className="text-3xl font-semibold">Terms of Service</h1>
        <p className="text-sm text-white/70">
          MIT-licensed code, acceptable use rules, and liability statements in both English and Korean.
        </p>
      </header>

      <article className="space-y-6">{content}</article>

      <footer className="border-t border-white/10 pt-4 text-xs text-white/60">
        Updated: {updatedLabel} · Contact thive8564@gmail.com
      </footer>
    </main>
  );
}
