import { useCallback } from 'react';
import { fetchProducts } from '../api/client';
import { ProductsQuery } from '../api/types';
import { useAsync } from './useAsync';

export const useProducts = (query: ProductsQuery) => {
  // The parent (App.tsx) memoises `query` on [appliedFilters, sortOrder, page],
  // so re-firing the request is driven by reference equality of `query`.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const loader = useCallback(() => fetchProducts(query), [query]);
  return useAsync(loader, [loader]);
};
