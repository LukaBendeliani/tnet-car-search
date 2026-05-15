import { useMemo } from 'react';
import { fetchManufacturers } from '../api/client';
import { ApiManufacturer } from '../api/types';
import { useAsync } from './useAsync';

export interface ManufacturerOption {
  id: string;
  name: string;
  isCar: boolean;
  isSpec: boolean;
  isMoto: boolean;
}

const toOption = (raw: ApiManufacturer): ManufacturerOption => ({
  id: String(raw.man_id),
  name: raw.man_name,
  isCar: raw.is_car === '1',
  isSpec: raw.is_spec === '1',
  isMoto: raw.is_moto === '1',
});

export const useManufacturers = () => {
  const state = useAsync(fetchManufacturers, []);
  const items = useMemo<ManufacturerOption[]>(
    () => (state.data ? state.data.map(toOption) : []),
    [state.data],
  );
  return { ...state, items };
};
