import React, { useState } from 'react';
import { Currency } from '../../types';
import { DisplayCar, VipTier } from '../../api/adapt';
import { formatNumber, formatPrice } from '../../utils/format';
import {
  Compare,
  Edit,
  Gearbox,
  GELIcon,
  GeorgiaFlagIcon,
  HeartIcon,
  Hot,
  Motor,
  SpeedometerIcon,
  Wheel,
} from '../icons';

interface CarCardProps {
  car: DisplayCar;
  currency: Currency;
}

const vipMeta: Record<Exclude<VipTier, 0>, { bg: string; label: string }> = {
  1: { bg: 'bg-[#4A6CFA]', label: 'VIP' },
  2: { bg: 'bg-[#FEC900]', label: 'VIP+' },
  3: { bg: 'bg-[#fd4100]', label: 'S-VIP' },
};

const VipBadge: React.FC<{ tier: VipTier }> = ({ tier }) => {
  if (tier === 0) return null;
  const meta = vipMeta[tier];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${meta.bg}`}
    >
      {meta.label}
    </span>
  );
};

const AnalyticsInfo: React.FC<{ views: number; postedAgo: string }> = ({
  views,
  postedAgo,
}) => (
  <span className="text-[12px] text-[#6F7383] mr-4">
    {formatNumber(views)} ნახვა{postedAgo ? ` • ${postedAgo}` : ''}
  </span>
);

const fallbackImage =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220"><rect width="320" height="220" fill="#EFF1F6"/><path d="M70 130 H250 L235 95 H85 Z" fill="#D6D9E5"/><circle cx="105" cy="140" r="14" fill="#C0C5D4"/><circle cx="215" cy="140" r="14" fill="#C0C5D4"/></svg>',
  );

const CustomsAndLocation: React.FC<{
  car: DisplayCar;
  align?: 'start' | 'end';
}> = ({ car, align = 'end' }) => (
  <div
    className={`flex items-center gap-3 text-[12px] ${align === 'end' ? 'justify-end' : 'justify-start'
      }`}
  >
    {car.customsPassed ? (
      <span className="font-medium text-[#26B753]">განბაჟებული</span>
    ) : car.customsFeeGel !== null ? (
      <span className="font-medium text-[#FF3B30]">
        განბაჟება {formatPrice(car.customsFeeGel, 'GEL')}
      </span>
    ) : (
      <span className="font-medium text-[#FF3B30]">განბაჟება —</span>
    )}
    <span className="inline-flex items-center gap-1.5 text-[#5A6072]">
      <span className="inline-flex h-4 w-4 overflow-hidden rounded-full">
        <GeorgiaFlagIcon />
      </span>
      <span>{car.location}</span>
    </span>
  </div>
);

export const CarCard: React.FC<CarCardProps> = ({ car, currency }) => {
  const [imageFailed, setImageFailed] = useState(false);

  const price = currency === 'GEL' ? car.priceGel : car.priceUsd;
  const priceLabel = price !== null ? formatPrice(price, currency) : '—';

  return (
    <article
      className={`group flex flex-col border ${car.isHighlighted
        ? 'bg-[#F0F9F7] border-[#59D8C9] rounded-[14px]'
        : 'bg-white border-white rounded-none md:rounded-[14px]'
        }`}
    >
      <div className="flex flex-col gap-[10px] p-4 md:grid md:grid-cols-[178px_3fr] md:gap-4">
        <div
          className="relative order-3 overflow-hidden rounded-lg bg-[#EFF1F6] md:order-none md:col-start-1 md:row-span-2"
          aria-label={car.title}
        >
          <img
            src={imageFailed ? fallbackImage : car.imageUrl}
            alt={car.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-[180px] w-full object-cover md:h-[140px]"
          />
          <button
            type="button"
            aria-label="შენახვა"
            className="absolute right-2 top-2 inline-flex items-center justify-center text-white md:hidden"
          >
            <HeartIcon size={20} />
          </button>
        </div>

        <div className="order-1 md:order-none md:col-start-2 md:row-start-1">
          <div className="flex items-center gap-2 md:items-start md:justify-between">
            <span className="md:hidden flex items-start justify-center">
              <VipBadge tier={car.vipTier} />
            </span>
            <h3 className="min-w-0 flex-1 truncate text-[14px] font-normal md:font-medium text-[#272A37] max-w-64 lg:max-w-full">
              {car.title}
              {car.year !== null && (
                <span className="ml-2 text-[14px] font-normal md:font-medium text-[#8C929B]">
                  {car.year}წ
                </span>
              )}
            </h3>
            <div className="hidden md:block">
              <CustomsAndLocation car={car} />
            </div>
          </div>
        </div>

        <div className="order-2 flex items-center justify-between gap-2 md:hidden">
          <div className="flex items-center text-[20px] font-bold text-[#272A37]">
            {priceLabel}
            <GELIcon className="ml-1" />
          </div>
          {car.customsPassed ? (
            <span className="text-[12px] font-medium text-[#26B753]">
              განბაჟებული
            </span>
          ) : car.customsFeeGel !== null ? (
            <span className="text-[12px] font-medium text-[#FF3B30] bg-[#FFE3E3] px-2 py-1.5 rounded-md">
              განბაჟება {formatPrice(car.customsFeeGel, 'GEL')}
            </span>
          ) : null}
        </div>

        <div className="order-4 flex flex-col md:order-none md:col-start-2 md:row-start-2">
          <div className="flex justify-between">
            <div className="hidden md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-4 md:text-[12px] md:font-medium md:text-[#1B1D25]">
              <div className="flex items-center gap-3">
                <Motor />
                <p>{car.fuelType}</p>
              </div>
              <div className="flex items-center gap-3">
                <SpeedometerIcon />
                <p>{car.mileage}</p>
              </div>
              <div className="flex items-center gap-3">
                <Gearbox />
                <p>{car.transmission}</p>
              </div>
              <div className="flex items-center gap-3">
                <Wheel />
                <p>{car.right_wheel}</p>
              </div>
            </div>

            <div className="grid w-full grid-cols-2 gap-x-6 gap-y-2 text-[12px] text-[#454857] md:hidden">
              <p>{car.mileage}</p>
              <p>{car.category}</p>
              <p>{car.fuelType}</p>
              <p>{car.right_wheel}</p>
              <p>{car.transmission}</p>
              <p>{car.location}</p>
            </div>

            <div className="hidden flex-col items-end justify-between md:flex">
              <div className="text-right">
                <div className="text-[20px] font-medium text-[#272A37] flex items-center">{priceLabel} <GELIcon className='ml-1' /></div>
              </div>
            </div>
          </div>

          <div className="mt-auto hidden items-center justify-between gap-4 md:flex">
            <div className="flex items-center gap-4">
              <VipBadge tier={car.vipTier} />
              <AnalyticsInfo views={car.views} postedAgo={car.postedAgo} />
            </div>
            <div className="flex items-center gap-3 text-[#7A8093]">
              <button type="button" aria-label="რედაქტირება" className="inline-flex items-center justify-center transition hover:text-[#272A37]">
                <Edit />
              </button>
              <button type="button" aria-label="შედარება" className="inline-flex items-center justify-center transition hover:text-[#272A37]">
                <Compare />
              </button>
              <button type="button" aria-label="შენახვა" className="inline-flex items-center justify-center transition hover:text-[#FF3B30]">
                <HeartIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>



      {car.stickers.length > 0 && (
        <>
          <hr className="hidden md:block mt-4 border-0 border-t border-[#E0E3EC]" />
          <div className="my-[10px] mx-4 flex flex-wrap items-center gap-2">
            {car.stickers.map(({ label, icon: Icon }, index) => (
              <span
                key={label + index}
                className={`inline-flex items-center rounded-full ${car.isHighlighted ? "bg-white" : "bg-[#f4f4f5]"} px-2 py-1.5 text-xs leading-3 items-start font-medium text-[#454857]`}
              >
                {Icon && <Icon className='mr-1' />}
                {label}
              </span>
            ))}
          </div>
        </>
      )}

      <hr className=" border-0 border-t border-[#E0E3EC] md:hidden" />

      <div className="px-4 py-3 flex items-center justify-between md:hidden">
        <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6F7383]">
          <Hot />
          {formatNumber(car.views)} ნახვა
          {car.postedAgo ? ` • ${car.postedAgo}` : ''}
        </span>
        <div className="flex items-center gap-[10px]">
          <Compare />
          <Edit />
        </div>
      </div>
    </article>
  );
};
