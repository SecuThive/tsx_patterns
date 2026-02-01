import { compileMDX } from 'next-mdx-remote/rsc';

import { legalMdxComponents } from '@/components/legal/legal-mdx';
import { loadMdxDocument } from '@/lib/mdx';

const formatUpdatedDate = (value: unknown) => {
  if (typeof value !== 'string') return '2026-02-01';
  try {
    return new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long' }).format(new Date(value));
  } catch (error) {
    console.warn('[about] failed to format date', error);
    return value;
  }
};

export const metadata = {
  title: 'About Us | TSX Patterns',
  description: 'tsx-patterns.com operates as a nonprofit, open-source-first pattern library for React engineers.',
};

export default async function AboutPage() {
  const doc = await loadMdxDocument('legal/about.mdx');
  const { content } = await compileMDX({
    source: doc.content,
    components: legalMdxComponents,
    options: { parseFrontmatter: false },
  });

  const updatedLabel = formatUpdatedDate(doc.frontmatter.updated ?? '2026-02-01');

  return (
    <main className="space-y-10">
      <header className="space-y-3 border-b border-white/10 pb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">About</p>
        <h1 className="text-3xl font-semibold">About tsx-patterns.com</h1>
        <p className="text-sm text-white/70">
          A volunteer-led knowledge base focused on reusable TypeScript/React patterns for modern product teams.
        </p>
      </header>

      <article className="space-y-6">{content}</article>

      <footer className="border-t border-white/10 pt-4 text-xs text-white/60">
        Updated: {updatedLabel} · Contact thive8564@gmail.com
      </footer>
    </main>
  );
}
