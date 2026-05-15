import { IconType } from '../components/icons';
import { Currency } from '../types';
import { buildProductImage } from './client';
import {
  driveTypeNames,
  fuelTypeNames,
  gearTypeNames,
  locationNames,
  stickerIcons,
  stickerNames,
} from './lookups';
import { ApiProduct } from './types';

export type VipTier = 0 | 1 | 2 | 3;
export type Sticker = { label: string, icon: IconType }

export interface DisplayCar {
  id: number;
  title: string;
  year: number | null;
  imageUrl: string;
  mileage: string;
  fuelType: string;
  transmission: string;
  driveType?: string;
  location: string;
  category: string;
  priceGel: number | null;
  priceUsd: number | null;
  vipTier: VipTier;
  customsPassed: boolean;
  customsFeeGel: number | null;
  right_wheel: string;
  views: number;
  postedAgo: string;
  isHighlighted: boolean;
  stickers: Sticker[];
}

const formatKm = (value?: number): string => {
  if (value === undefined || value === null) return '—';
  return `${value.toLocaleString('ka-GE').replace(/,/g, ' ')} კმ`;
};

const composeTitle = (product: ApiProduct): string => {
  const parts = [product.man_name, product.model_name, product.car_model]
    .map((part) => (typeof part === 'string' ? part.trim() : ''))
    .filter((part) => part.length > 0);
  if (parts.length === 0) return `განცხადება #${product.car_id}`;
  return parts.join(' ');
};

const computeCustomsFee = (
  engineVolume: number | undefined,
  prodYear: number | undefined,
): number | null => {
  if (!engineVolume) return null;
  const currentYear = new Date().getFullYear();
  const age =
    prodYear !== undefined ? Math.max(0, currentYear - prodYear) : 5;
  let ratePerCc: number;
  if (age <= 1) ratePerCc = 1.5;
  else if (age <= 3) ratePerCc = 1.4;
  else if (age <= 5) ratePerCc = 1.3;
  else if (age <= 8) ratePerCc = 1.2;
  else if (age <= 12) ratePerCc = 1.45;
  else ratePerCc = 1.6;
  return Math.round(engineVolume * ratePerCc);
};

const toVipTier = (orderNumber: number | undefined): VipTier => {
  if (orderNumber === 10) return 1;
  if (orderNumber === 15) return 2;
  if (orderNumber === 20) return 3;
  return 0;
};

const STICKER_PRIMES = Object.keys(stickerNames)
  .map((key) => Number(key))
  .filter((id) => Number.isFinite(id) && id > 1);

const extractStickers = (value: number | null | undefined): {label: string, icon: IconType }[] => {
  if (!value || !Number.isFinite(value) || value <= 1) return [];
  return STICKER_PRIMES
    .filter((prime) => value % prime === 0)
    .map((prime) => ({label: stickerNames[prime], icon: stickerIcons[prime] }))
    .filter((sticker) => Boolean(sticker.label));
};

const formatPostedAgo = (orderDate: string | undefined): string => {
  if (!orderDate) return '';
  const parsed = new Date(orderDate.replace(' ', 'T'));
  if (Number.isNaN(parsed.getTime())) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - parsed.getTime()) / 1000));
  if (diffSec < 60) return 'რამოდენიმე წამის წინ';
  const minutes = Math.floor(diffSec / 60);
  if (minutes < 60) return `${minutes} წუთის წინ`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} საათის წინ`;
  const days = Math.floor(hours / 24);
  return `${days} დღის წინ`;
};

export const adaptProduct = (
  product: ApiProduct,
  queriedCurrency: Currency = 'GEL',
  categoryName?: string,
): DisplayCar => {
  const queriedPrice = product.price_value ?? null;
  const usd = product.price_usd ?? product.price ?? null;

  const priceGel = queriedCurrency === 'GEL' ? queriedPrice : null;
  const priceUsd =
    queriedCurrency === 'USD' ? queriedPrice ?? usd : usd;

  const customsPassed = Boolean(product.customs_passed);

  return {
    id: product.car_id,
    title: composeTitle(product),
    year: product.prod_year ?? null,
    imageUrl: buildProductImage(product),
    mileage: formatKm(product.car_run_km ?? product.car_run),
    fuelType:
      product.fuel_type_id !== undefined
        ? fuelTypeNames[product.fuel_type_id] ?? '—'
        : '—',
    transmission:
      product.gear_type_id !== undefined
        ? gearTypeNames[product.gear_type_id] ?? '—'
        : '—',
    driveType:
      product.drive_type_id !== undefined
        ? driveTypeNames[product.drive_type_id]
        : undefined,
    location:
      product.location_id !== undefined
        ? locationNames[product.location_id] ?? '—'
        : '—',
    category: categoryName ?? '—',
    priceGel,
    priceUsd,
    vipTier: toVipTier(product.order_number),
    customsPassed,
    customsFeeGel: customsPassed
      ? null
      : computeCustomsFee(product.engine_volume, product.prod_year),
    right_wheel: product.right_wheel ? 'მარჯვენა' : 'მარცხენა',
    views: product.views ?? 0,
    postedAgo: formatPostedAgo(product.order_date),
    isHighlighted: product.prom_color === 1,
    stickers: extractStickers(product.stickers), 
  };
};
