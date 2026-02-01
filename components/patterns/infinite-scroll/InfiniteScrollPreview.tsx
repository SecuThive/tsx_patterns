'use client';

import { useMemo } from 'react';

import { useInfiniteScroll } from '@/lib/hooks/useInfiniteScroll';

type Post = {
  id: number;
  title: string;
  excerpt: string;
  publishedAt: string;
};

const MOCK_POSTS: Post[] = Array.from({ length: 50 }, (_, index) => ({
  id: index + 1,
  title: `Pattern update #${index + 1}`,
  excerpt: 'A quick summary of the latest production pattern we published on tsx-patterns.com.',
  publishedAt: new Date(Date.now() - index * 36_000_00).toISOString(),
}));

const PAGE_SIZE = 8;

async function fetchPosts(cursor: number | null) {
  const start = cursor ?? 0;
  const slice = MOCK_POSTS.slice(start, start + PAGE_SIZE);
  const nextCursor = start + slice.length < MOCK_POSTS.length ? start + slice.length : null;

  await new Promise((resolve) => setTimeout(resolve, 350));

  return {
    items: slice,
    nextCursor,
    hasNextPage: nextCursor !== null,
  };
}

export function InfiniteScrollPreview() {
  const { items, isLoading, isError, hasNextPage, sentinelRef } = useInfiniteScroll<Post, number>({
    fetchPage: fetchPosts,
    initialCursor: 0,
    observerOptions: { rootMargin: '200px' },
  });

  const skeletonCount = useMemo(() => (isLoading ? Math.min(PAGE_SIZE, MOCK_POSTS.length - items.length) : 0), [isLoading, items.length]);

  return (
    <section className="space-y-4">
      <ul className="grid gap-3">
        {items.map((post) => (
          <li key={post.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">{new Date(post.publishedAt).toLocaleDateString('en-US')}</p>
            <p className="mt-2 text-lg font-semibold text-white">{post.title}</p>
            <p className="mt-1 text-sm text-white/70">{post.excerpt}</p>
          </li>
        ))}
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <li key={`skeleton-${index}`} className="animate-pulse rounded-2xl border border-white/5 bg-white/5 p-4 text-sm text-white/50">
            Loading...
          </li>
        ))}
      </ul>

      {isError ? (
        <p className="text-sm text-red-300">Something went wrong while loading data.</p>
      ) : null}

      {!hasNextPage ? (
        <p className="text-center text-xs uppercase tracking-[0.4em] text-white/50">You have reached the end.</p>
      ) : (
        <div ref={sentinelRef} aria-hidden className="h-1 w-full" />
      )}
    </section>
  );
}
