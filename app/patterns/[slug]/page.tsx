import type { ComponentType, ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { PatternVariantShowcase } from '@/components/ui/PatternVariantShowcase';
import { getPatternBySlug, patternRegistry } from '@/lib/patterns';
import type { CodeFile } from '@/lib/patterns';

type ResolvedVariant = {
  id: string;
  title: string;
  description: string;
  preview: ReactNode;
  files: readonly CodeFile[];
};

type PatternPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return patternRegistry.map((pattern) => ({ slug: pattern.slug }));
}

export default async function PatternDetailPage({ params }: PatternPageProps) {
  const pattern = getPatternBySlug(params.slug);
  if (!pattern) {
    notFound();
  }

  const variants = (
    await Promise.all(
      pattern.variants.map(async (variant) => {
        const [previewModule, codeModule] = await Promise.all([variant.preview(), variant.code()]);
        const PreviewComponent = previewModule.default as ComponentType | undefined;
        if (!PreviewComponent) {
          return null;
        }

        const files = codeModule.files ?? codeModule.tabsPatternFiles ?? [];
        return {
          id: variant.id,
          title: variant.title,
          description: variant.description,
          preview: <PreviewComponent />,
          files,
        } as ResolvedVariant;
      })
    )
  ).filter((variant): variant is ResolvedVariant => Boolean(variant));

  if (!variants.length) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <header className="space-y-3">
        <nav className="text-[10px] uppercase tracking-[0.35em] text-white/40">
          <Link className="text-white/70 transition hover:text-white" href="/patterns">
            Pattern Library
          </Link>
          <span className="mx-2 text-white/30">/</span>
          <span className="text-white/70">{pattern.slug}</span>
        </nav>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{pattern.slug}</p>
            <h1 className="text-3xl font-semibold">{pattern.title}</h1>
          </div>
          <Link
            href="/patterns"
            className="inline-flex items-center rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Back to library
          </Link>
        </div>
        <p className="text-sm text-white/70">{pattern.description}</p>
      </header>

      <PatternVariantShowcase patternLabel={pattern.title} variants={variants} />
    </article>
  );
}
