import { useMemo } from 'react';
import { fetchCategories } from '../api/client';
import { ApiCategory } from '../api/types';
import { useAsync } from './useAsync';

export interface CategoryOption {
  id: string;
  name: string;
  vehicleTypes?: number[];
}

const toOption = (raw: ApiCategory): CategoryOption => ({
  id: String(raw.category_id),
  name: raw.title,
  vehicleTypes: raw.vehicle_types,
});

export const useCategories = () => {
  const state = useAsync(fetchCategories, []);
  const items = useMemo<CategoryOption[]>(
    () => (state.data ? state.data.map(toOption) : []),
    [state.data],
  );
  return { ...state, items };
};
