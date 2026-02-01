import type { HTMLAttributes } from 'react';
import { compileMDX } from 'next-mdx-remote/rsc';

import { loadMdxDocument } from '@/lib/mdx';
import { cn } from '@/lib/utils';

const mdxComponents = {
  h2: (props: HTMLAttributes<HTMLHeadingElement>) => (
    <h2 {...props} className={cn('text-2xl font-semibold text-white', props.className)} />
  ),
  p: (props: HTMLAttributes<HTMLParagraphElement>) => (
    <p {...props} className={cn('text-base leading-relaxed text-white/70', props.className)} />
  ),
  ol: (props: HTMLAttributes<HTMLOListElement>) => (
    <ol {...props} className={cn('list-decimal space-y-2 pl-6 text-white/80', props.className)} />
  ),
  ul: (props: HTMLAttributes<HTMLUListElement>) => (
    <ul {...props} className={cn('list-disc space-y-2 pl-6 text-white/80', props.className)} />
  ),
  li: (props: HTMLAttributes<HTMLLIElement>) => (
    <li {...props} className={cn('text-sm leading-relaxed text-white/80', props.className)} />
  ),
};

export default async function DocsPage() {
  const doc = await loadMdxDocument('docs/getting-started.mdx');
  const title = typeof doc.frontmatter.title === 'string' ? doc.frontmatter.title : 'Getting Started';
  const description =
    typeof doc.frontmatter.description === 'string' ? doc.frontmatter.description : 'Quick reference before adopting any pattern';

  const { content } = await compileMDX({
    source: doc.content,
    components: mdxComponents,
    options: { parseFrontmatter: false },
  });

  return (
    <article className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">Docs</p>
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="text-sm text-white/70">{description}</p>
      </header>
      <div className="space-y-6">{content}</div>
    </article>
  );
}
