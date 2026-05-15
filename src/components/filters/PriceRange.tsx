import React from 'react';
import { Currency, PriceRange as PriceRangeValue } from '../../types';
import { formatNumber, onlyDigits } from '../../utils/format';

interface PriceRangeProps {
  value: PriceRangeValue;
  currency: Currency;
  onChange: (next: PriceRangeValue) => void;
  onCurrencyChange: (next: Currency) => void;
}

const displayValue = (raw: string): string => {
  if (!raw) return '';
  const numeric = Number(raw);
  if (!Number.isFinite(numeric)) return raw;
  return formatNumber(numeric);
};

export const PriceRange: React.FC<PriceRangeProps> = ({
  value,
  currency,
  onChange,
  onCurrencyChange,
}) => {
  const handleField = (key: 'from' | 'to') => (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    onChange({ ...value, [key]: onlyDigits(event.target.value) });
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12px] font-medium text-[#5A6072]">ფასი</span>
        <div className="inline-flex h-7 items-center rounded-full border border-line bg-white p-0.5 text-[11px] font-semibold">
          {(['GEL', 'USD'] as Currency[]).map((option) => {
            const isActive = option === currency;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onCurrencyChange(option)}
                aria-pressed={isActive}
                className={`flex h-6 w-7 items-center justify-center rounded-full transition ${
                  isActive
                    ? 'bg-[#1A1F2C] text-white'
                    : 'text-[#7A8093] hover:text-[#2A2F3D]'
                }`}
              >
                {option === 'GEL' ? '₾' : '$'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <label className="relative flex-1">
          <span className="sr-only">მინიმუმი</span>
          <input
            type="text"
            inputMode="numeric"
            value={displayValue(value.from)}
            onChange={handleField('from')}
            placeholder="დან"
            className="field-input pr-7"
          />
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[12px] text-[#9AA0B2]">
            {currency === 'GEL' ? '₾' : '$'}
          </span>
        </label>
        <div className='h-0.5 bg-[#8C929B] w-1.5 rounded-full'></div>
        <label className="relative flex-1">
          <span className="sr-only">მაქსიმუმი</span>
          <input
            type="text"
            inputMode="numeric"
            value={displayValue(value.to)}
            onChange={handleField('to')}
            placeholder="მდე"
            className="field-input pr-7"
          />
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[12px] text-[#9AA0B2]">
            {currency === 'GEL' ? '₾' : '$'}
          </span>
        </label>
      </div>
    </div>
  );
};
