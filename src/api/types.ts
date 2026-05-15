export interface ApiManufacturer {
  man_id: string;
  man_name: string;
  is_car: '0' | '1';
  is_spec: '0' | '1';
  is_moto: '0' | '1';
}

export interface ApiModel {
  model_id: number | string;
  model_name: string;
  man_id?: number | string;
  is_car?: boolean;
  is_moto?: boolean;
  is_spec?: boolean;
}

export interface ApiCategory {
  category_id: number;
  title: string;
  category_type?: number;
  has_icon?: number;
  seo_title?: string;
  vehicle_types?: number[];
}

export interface ApiCategoriesResponse {
  data?: ApiCategory[];
  items?: ApiCategory[];
}

export interface ApiProduct {
  car_id: number;
  status_id?: number;
  user_id?: number;
  dealer_user_id?: number;
  paid_add?: number;
  order_number?: number;
  stickers?: number | null;
  photo: string;
  pic_number?: number;
  prod_year?: number;
  prod_month?: number;
  man_id?: number;
  model_id?: number;
  car_model?: string;
  price?: number;
  price_usd?: number;
  price_value?: number;
  fuel_type_id?: number;
  gear_type_id?: number;
  drive_type_id?: number;
  car_run?: number;
  car_run_km?: number;
  car_run_dim?: number;
  engine_volume?: number;
  right_wheel?: boolean;
  customs_passed?: boolean;
  client_name?: string;
  client_phone?: string;
  location_id?: number;
  parent_loc_id?: number;
  currency_id?: number;
  vehicle_type?: number;
  category_id?: number;
  order_date?: string;
  photo_ver?: number | string;
  vip?: number;
  prom_color?: number;
  for_rent?: boolean | number;
  views?: number;
  man_name?: string;
  model_name?: string;
}

export interface ApiProductsMeta {
  total?: number;
  per_page?: number;
  current_page?: number;
  last_page?: number;
}

export interface ApiProductsResponse {
  statusCode?: number;
  statusMessage?: string;
  data?: {
    items?: ApiProduct[];
    meta?: ApiProductsMeta;
    total?: number;
  };
  items?: ApiProduct[];
  meta?: ApiProductsMeta;
}

export type ForRent = 0 | 1;

export type SortOrder = 1 | 2 | 3 | 4 | 5 | 6;

export type PeriodCode =
  | '1h'
  | '2h'
  | '3h'
  | '6h'
  | '12h'
  | '24h'
  | '1d'
  | '2d'
  | '3d'
  | '1w'
  | '2w'
  | '3w';

export type VehicleTypeId = 0 | 1 | 2;

export type VipTypeId = 10 | 15 | 20;

export interface ProductsQuery {
  forRent?: ForRent;
  typeId?: VehicleTypeId;
  vipTypeId?: VipTypeId;
  manIds?: string[];
  catIds?: string[];
  priceFrom?: string;
  priceTo?: string;
  currencyId?: 1 | 2;
  period?: PeriodCode;
  sortOrder?: SortOrder;
  page?: number;
}
