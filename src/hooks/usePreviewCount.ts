import { useEffect, useState } from 'react';
import { fetchProductsCount } from '../api/client';
import { ProductsQuery } from '../api/types';

export interface PreviewCountResult {
  count: number | null;
  loading: boolean;
}

// Re-fetches the total count whenever the pending filter `query` changes,
// debounced so quick keystrokes/clicks don't spam the API. `loading` is true
// from the moment the query changes until the next response settles.
export const usePreviewCount = (
  query: ProductsQuery,
  delayMs = 300,
): PreviewCountResult => {
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const handle = setTimeout(() => setDebouncedQuery(query), delayMs);
    return () => clearTimeout(handle);
  }, [query, delayMs]);

  useEffect(() => {
    let cancelled = false;
    fetchProductsCount(debouncedQuery)
      .then((total) => {
        if (cancelled) return;
        setCount(total);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  return { count, loading };
};
