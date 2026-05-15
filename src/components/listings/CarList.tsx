import React from 'react';
import { Currency } from '../../types';
import { CarCard } from './CarCard';
import { Pagination } from './Pagination';
import { formatNumber } from '../../utils/format';
import { DisplayCar } from '../../api/adapt';
import { PeriodCode, SortOrder } from '../../api/types';
import { Select } from '../ui/Select';
import { CloseIcon, FilterIcon } from '../icons';

export interface FilterPill {
  key: string;
  label: string;
  onRemove: () => void;
}

interface CarListProps {
  cars: DisplayCar[];
  currency: Currency;
  totalCount: number;
  loading: boolean;
  error: Error | null;
  sortOrder: SortOrder;
  onSortChange: (next: SortOrder) => void;
  period: PeriodCode | '';
  onPeriodChange: (next: PeriodCode | '') => void;
  onOpenMobileFilters: () => void;
  filterPills?: FilterPill[];
  onRetry: () => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const sortOptions = [
  { value: '1', label: 'თარიღი კლებადობით' },
  { value: '2', label: 'თარიღი ზრდადობით' },
  { value: '3', label: 'ფასი კლებადობით' },
  { value: '4', label: 'ფასი ზრდადობით' },
  { value: '5', label: 'გარბენი კლებადობით' },
  { value: '6', label: 'გარბენი ზრდადობით' },
];

const periodOptions = [
  { value: '1h', label: 'ბოლო 1 საათი' },
  { value: '3h', label: 'ბოლო 3 საათი' },
  { value: '6h', label: 'ბოლო 6 საათი' },
  { value: '12h', label: 'ბოლო 12 საათი' },
  { value: '24h', label: 'ბოლო 24 საათი' },
];

const isPeriodCode = (value: string): value is PeriodCode =>
  periodOptions.some((option) => option.value === value);

export const CarList: React.FC<CarListProps> = ({
  cars,
  currency,
  totalCount,
  loading,
  error,
  sortOrder,
  onSortChange,
  period,
  onPeriodChange,
  onOpenMobileFilters,
  filterPills = [],
  onRetry,
  page,
  totalPages,
  onPageChange,
}) => (
  <section className="flex flex-col gap-3 md:mt-9">
    <header className="flex flex-wrap items-center justify-between gap-2">
      <div className="bg-[#F2F2F6] flex py-4 px-3 w-full items-center gap-2 md:hidden">
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-line bg-white px-3 text-[13px] font-medium text-[#272A37]"
          aria-label="ფილტრის გახსნა"
        >
          <FilterIcon size={16} />
          ფილტრი
        </button>
        {filterPills.length > 0 && (
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto whitespace-nowrap">
            {filterPills.map((pill) => (
              <span
                key={pill.key}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[#3F4554]"
              >
                {pill.label}
                <button
                  type="button"
                  onClick={pill.onRemove}
                  aria-label={`${pill.label} მოშორება`}
                  className="-mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full text-[#7A8093] transition hover:bg-[#F0F2F5] hover:text-[#272A37]"
                >
                  <CloseIcon size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
      <p className="hidden text-base text-[#272A37] md:block">
        {formatNumber(totalCount)} განცხადება
      </p>
      <div className="hidden md:flex items-center gap-2 text-[12px] text-[#7A8093]">
        <div className="min-w-[140px] md:min-w-[180px]">
          <Select
            value={period}
            options={periodOptions}
            placeholder="ნებისმიერ დროს"
            searchable={false}
            onChange={(value) => {
              if (value === '' || isPeriodCode(value)) onPeriodChange(value);
            }}
          />
        </div>
        <div className="min-w-[140px] md:min-w-[200px]">
          <Select
            value={String(sortOrder)}
            options={sortOptions}
            placeholder="აირჩიე"
            searchable={false}
            clearable={false}
            onChange={(value) => {
              if (value) onSortChange(Number(value) as SortOrder);
            }}
          />
        </div>
      </div>
     
    </header>

    {error ? (
      <div className="rounded-card border border-danger/20 bg-danger/5 p-6 text-center text-[13px] text-danger">
        <p className="font-medium">მონაცემების მოთხოვნა ვერ მოხერხდა.</p>
        <p className="mt-1 text-[12px] text-[#5A6072]">{error.message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-[13px] font-medium text-[#3F4554]"
        >
          ხელახლა ცდა
        </button>
      </div>
    ) : loading ? (
      <div className="flex flex-col gap-0 md:gap-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="grid h-[140px] grid-cols-[120px_1fr] gap-3 rounded-card border border-line bg-white p-3 md:h-[180px] md:grid-cols-[220px_1fr_auto] md:p-4"
          >
            <div className="animate-pulse rounded-lg bg-[#EFF1F6]" />
            <div className="flex flex-col gap-2">
              <div className="h-4 w-2/3 animate-pulse rounded bg-[#EFF1F6]" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-[#EFF1F6]" />
              <div className="mt-auto grid grid-cols-2 gap-1.5">
                <div className="h-3 animate-pulse rounded bg-[#EFF1F6]" />
                <div className="h-3 animate-pulse rounded bg-[#EFF1F6]" />
              </div>
            </div>
            <div className="hidden flex-col items-end justify-between md:flex">
              <div className="h-5 w-20 animate-pulse rounded bg-[#EFF1F6]" />
              <div className="h-8 w-24 animate-pulse rounded bg-[#EFF1F6]" />
            </div>
          </div>
        ))}
      </div>
    ) : cars.length === 0 ? (
      <div className="rounded-card border border-dashed border-line bg-white p-10 text-center text-[13px] text-[#7A8093]">
        არცერთი შედეგი არ მოიძებნა. შეცვალე ფილტრები და სცადე ხელახლა.
      </div>
    ) : (
      <>
        <div className="flex flex-col gap-0 md:gap-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} currency={currency} />
          ))}
        </div>
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={onPageChange}
        />
      </>
    )}
  </section>
);
