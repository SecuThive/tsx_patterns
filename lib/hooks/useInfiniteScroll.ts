'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type UseInfiniteScrollPage<TItem, TCursor> = {
  items: TItem[];
  nextCursor: TCursor | null;
  hasNextPage: boolean;
};

export type UseInfiniteScrollOptions<TItem, TCursor> = {
  fetchPage: (cursor: TCursor | null) => Promise<UseInfiniteScrollPage<TItem, TCursor>>;
  initialCursor?: TCursor | null;
  enabled?: boolean;
  observerOptions?: IntersectionObserverInit;
};

export type UseInfiniteScrollResult<TItem> = {
  items: TItem[];
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  hasNextPage: boolean;
  loadMore: () => void;
  sentinelRef: (node: HTMLElement | null) => void;
};

export function useInfiniteScroll<TItem, TCursor = string>({
  fetchPage,
  initialCursor = null,
  enabled = true,
  observerOptions,
}: UseInfiniteScrollOptions<TItem, TCursor>): UseInfiniteScrollResult<TItem> {
  const [items, setItems] = useState<TItem[]>([]);
  const [cursor, setCursor] = useState<TCursor | null>(initialCursor);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const sentinelNode = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isRequestInFlight = useRef(false);

  const loadMore = useCallback(() => {
    if (!enabled || isRequestInFlight.current || !hasNextPage) {
      return;
    }

    isRequestInFlight.current = true;
    setIsLoading(true);
    setIsError(false);
    setError(null);

    fetchPage(cursor)
      .then((page) => {
        setItems((prev) => [...prev, ...page.items]);
        setCursor(page.nextCursor);
        setHasNextPage(page.hasNextPage);
      })
      .catch((err) => {
        setIsError(true);
        setError(err);
      })
      .finally(() => {
        isRequestInFlight.current = false;
        setIsLoading(false);
      });
  }, [cursor, enabled, fetchPage, hasNextPage]);

  useEffect(() => {
    if (!enabled || items.length > 0 || !hasNextPage || isRequestInFlight.current) {
      return;
    }

    loadMore();
  }, [enabled, hasNextPage, items.length, loadMore]);

  const setSentinelRef = useCallback((node: HTMLElement | null) => {
    sentinelNode.current = node;
    if (observerRef.current) {
      observerRef.current.disconnect();
    }
    if (node && enabled) {
      observerRef.current = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          loadMore();
        }
      }, observerOptions);
      observerRef.current.observe(node);
    }
  }, [enabled, loadMore, observerOptions]);

  return {
    items,
    isLoading,
    isError,
    error,
    hasNextPage,
    loadMore,
    sentinelRef: setSentinelRef,
  };
}
