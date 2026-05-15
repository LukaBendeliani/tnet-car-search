import React from 'react';
import { BikeIcon, CarIcon, TractorIcon } from '../icons';
import { VehicleType } from '../../types';

interface DealTypeToggleProps {
  value: VehicleType;
  onChange: (value: VehicleType) => void;
}

const transportTabs: Array<{
  id: VehicleType;
  Icon: React.FC<{ fill: string }>;
  border: string;
}> = [
  { id: 'car', Icon: CarIcon, border: 'md:rounded-tl-xl' },
  { id: 'truck', Icon: TractorIcon, border: 'rounded-none' },
  { id: 'moto', Icon: BikeIcon, border: 'md:rounded-tr-xl' },
];

export const DealTypeToggle: React.FC<DealTypeToggleProps> = ({
  value,
  onChange,
}) => (
  <div className="space-y-3">
    <div className="flex items-center bg-[#F9F9FB] md:rounded-t-xl">
      {transportTabs.map((tab, index) => {
        const isActive = tab.id === value;
        const leftBorder = index !== 0 ? 'border-l' : '';
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`flex flex-1 items-center justify-center ${tab.border} py-2 transition ${
              isActive
                ? `bg-white border-b border-b-[#FD4100] ${leftBorder}`
                : `border-b border-[#E9E9F0] ${leftBorder}`
            }`}
            aria-pressed={isActive}
          >
            <tab.Icon fill={isActive ? '#FD4100' : '#8C929B'} />
          </button>
        );
      })}
    </div>
  </div>
);
