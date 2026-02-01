import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

const baseParagraph = 'text-sm leading-relaxed text-white/80';
const baseList = 'space-y-2 pl-6 text-sm leading-relaxed text-white/80';

export const legalMdxComponents = {
  h2: (props: HTMLAttributes<HTMLHeadingElement>) => (
    <h2 {...props} className={cn('text-2xl font-semibold text-white', props.className)} />
  ),
  h3: (props: HTMLAttributes<HTMLHeadingElement>) => (
    <h3 {...props} className={cn('text-xl font-semibold text-white', props.className)} />
  ),
  p: (props: HTMLAttributes<HTMLParagraphElement>) => (
    <p {...props} className={cn(baseParagraph, props.className)} />
  ),
  ul: (props: HTMLAttributes<HTMLUListElement>) => (
    <ul {...props} className={cn('list-disc', baseList, props.className)} />
  ),
  ol: (props: HTMLAttributes<HTMLOListElement>) => (
    <ol {...props} className={cn('list-decimal', baseList, props.className)} />
  ),
  li: (props: HTMLAttributes<HTMLLIElement>) => (
    <li {...props} className={cn('text-sm leading-relaxed text-white/80', props.className)} />
  ),
  strong: (props: HTMLAttributes<HTMLElement>) => (
    <strong {...props} className={cn('font-semibold text-white', props.className)} />
  ),
  a: (props: HTMLAttributes<HTMLAnchorElement>) => (
    <a
      {...props}
      className={cn('text-sm font-semibold text-sky-300 underline decoration-dotted underline-offset-4', props.className)}
    />
  ),
  blockquote: (props: HTMLAttributes<HTMLElement>) => (
    <blockquote {...props} className={cn('border-l-4 border-white/20 pl-4 text-base italic text-white/70', props.className)} />
  ),
};
