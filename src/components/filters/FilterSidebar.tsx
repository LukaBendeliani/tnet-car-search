import React, { useMemo } from 'react';
import { FilterState, SelectOption, VehicleType } from '../../types';
import { Select } from '../ui/Select';
import { DealTypeToggle } from './DealTypeToggle';
import { PriceRange } from './PriceRange';
import { ManufacturerOption } from '../../hooks/useManufacturers';
import { CategoryOption } from '../../hooks/useCategories';
import { formatNumber } from '../../utils/format';

interface FilterSidebarProps {
  state: FilterState;
  onChange: (next: FilterState) => void;
  onSubmit: () => void;
  resultCount: number;
  resultLoading?: boolean;
  manufacturers: ManufacturerOption[];
  categories: CategoryOption[];
  manufacturersLoading: boolean;
  categoriesLoading: boolean;
}

const Spinner: React.FC = () => (
  <svg
    aria-hidden
    className="h-4 w-4 animate-spin text-white"
    viewBox="0 0 24 24"
    fill="none"
  >
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.3" />
    <path
      d="M21 12a9 9 0 0 0-9-9"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const toSelectOption = (item: { id: string; name: string }): SelectOption => ({
  value: item.id,
  label: item.name,
});

const dealTypeOptions: SelectOption[] = [
  { value: 'sale', label: 'იყიდება' },
  { value: 'rent', label: 'ქირავდება' },
];

const categoryVehicleCode: Record<VehicleType, number> = {
  car: 0,
  truck: 1,
  moto: 2,
};

const matchesVehicleType = (
  manufacturer: ManufacturerOption,
  vehicleType: VehicleType,
): boolean => {
  if (vehicleType === 'car') return manufacturer.isCar;
  if (vehicleType === 'truck') return manufacturer.isSpec;
  return manufacturer.isMoto;
};

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  state,
  onChange,
  onSubmit,
  resultCount,
  resultLoading = false,
  manufacturers,
  categories,
  manufacturersLoading,
  categoriesLoading,
}) => {
  const manufacturerOptions = useMemo(
    () =>
      manufacturers
        .filter((item) => matchesVehicleType(item, state.vehicleType))
        .map(toSelectOption),
    [manufacturers, state.vehicleType],
  );

  const categoryOptions = useMemo(() => {
    const code = categoryVehicleCode[state.vehicleType];
    return categories
      .filter(
        (item) =>
          !item.vehicleTypes ||
          item.vehicleTypes.length === 0 ||
          item.vehicleTypes.includes(code),
      )
      .map(toSelectOption);
  }, [categories, state.vehicleType]);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="filter-card flex h-full flex-col"
    >
      <div className="flex-1">
        <DealTypeToggle
          value={state.vehicleType}
          onChange={(vehicleType) =>
            onChange({
              ...state,
              vehicleType,
              manufacturerId: '',
              categoryId: '',
            })
          }
        />
        <div className='flex flex-col mt-[22px] mb-6 px-6 gap-5'>
          <Select
            label="გარიგების ტიპი"
            placeholder="აირჩიე"
            searchable={false}
            clearable={false}
            value={state.dealType}
            options={dealTypeOptions}
            onChange={(value) => {
              if (value === 'sale' || value === 'rent') {
                onChange({ ...state, dealType: value });
              }
            }}
          />

          <Select
            label="მწარმოებელი"
            placeholder={
              manufacturersLoading ? 'იტვირთება...' : 'ყველა მწარმოებელი'
            }
            value={state.manufacturerId}
            options={manufacturerOptions}
            onChange={(manufacturerId) =>
              onChange({ ...state, manufacturerId })
            }
          />

          <Select
            label="კატეგორია"
            placeholder={
              categoriesLoading ? 'იტვირთება...' : 'ყველა კატეგორია'
            }
            value={state.categoryId}
            options={categoryOptions}
            onChange={(categoryId) => onChange({ ...state, categoryId })}
          />
        </div>
        <hr className='bg-[#E9E9F0]' />
        <div className='px-6 mt-4 mb-[44px]'>
          <PriceRange
            value={state.price}
            currency={state.currency}
            onChange={(price) => onChange({ ...state, price })}
            onCurrencyChange={(currency) => onChange({ ...state, currency })}
          />
        </div>
      </div>

      <div className="border-t border-line px-4 py-3 shadow-[0px_2px_16px_0px_#272A3721] md:rounded-b-lg">
        <button
          type="submit"
          aria-busy={resultLoading}
          className="inline-flex h-8 w-full items-center justify-center gap-2 rounded-md bg-[#FD4100] text-[14px] font-bold text-white"
        >
          ძებნა
          {resultLoading ? <Spinner /> : <span>{formatNumber(resultCount)}</span>}
        </button>
      </div>
    </form>
  );
};
