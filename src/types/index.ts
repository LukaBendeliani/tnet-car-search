export type DealType = 'sale' | 'rent';

export type VehicleType = 'car' | 'truck' | 'moto';

export type Currency = 'GEL' | 'USD';

export interface SelectOption {
  value: string;
  label: string;
}

export interface PriceRange {
  from: string;
  to: string;
}

export interface FilterState {
  vehicleType: VehicleType;
  dealType: DealType;
  manufacturerId: string;
  categoryId: string;
  price: PriceRange;
  currency: Currency;
}
