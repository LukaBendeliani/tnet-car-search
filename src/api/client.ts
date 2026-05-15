import {
  ApiCategoriesResponse,
  ApiCategory,
  ApiManufacturer,
  ApiModel,
  ApiProduct,
  ApiProductsResponse,
  ProductsQuery,
} from './types';

const STATIC_PREFIX = 'https://static.my.ge';
const API_PREFIX = 'https://api2.myauto.ge';

const json = async <T>(input: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(input, {
    ...init,
    headers: { Accept: 'application/json', ...(init?.headers ?? {}) },
  });
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
};

export const fetchManufacturers = async (): Promise<ApiManufacturer[]> =>
  json(`${STATIC_PREFIX}/myauto/js/mans.json`);

export const fetchModels = async (manId: string | number): Promise<ApiModel[]> => {
  const raw = await json<unknown>(
    `${API_PREFIX}/ka/getManModels?man_id=${manId}`,
  );
  if (Array.isArray(raw)) return raw as ApiModel[];
  if (raw && typeof raw === 'object' && 'data' in raw) {
    const data = (raw as { data: unknown }).data;
    if (Array.isArray(data)) return data as ApiModel[];
  }
  return [];
};

export const fetchCategories = async (): Promise<ApiCategory[]> => {
  const raw = await json<ApiCategoriesResponse | ApiCategory[]>(
    `${API_PREFIX}/ka/cats/get`,
  );
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw.data)) return raw.data;
  if (Array.isArray(raw.items)) return raw.items;
  return [];
};

const buildMansParam = (manIds: string[]): string => {
  return manIds
    .filter(Boolean)
    .map((id) => String(id))
    .join('-');
};

const buildCatsParam = (catIds: string[]): string =>
  catIds
    .filter(Boolean)
    .map((id) => String(id))
    .join('.');

const buildProductsParams = (query: ProductsQuery): URLSearchParams => {
  const params = new URLSearchParams();
  if (query.forRent !== undefined) params.set('ForRent', String(query.forRent));
  if (query.typeId !== undefined) params.set('TypeID', String(query.typeId));
  if (query.vipTypeId !== undefined) {
    params.set('VipTypeId', String(query.vipTypeId));
  }
  if (query.manIds && query.manIds.length > 0) {
    const value = buildMansParam(query.manIds);
    if (value) params.set('Mans', value);
  }
  if (query.catIds && query.catIds.length > 0) {
    const value = buildCatsParam(query.catIds);
    if (value) params.set('Cats', value);
  }
  if (query.priceFrom) params.set('PriceFrom', query.priceFrom);
  if (query.priceTo) params.set('PriceTo', query.priceTo);
  if (query.currencyId) params.set('CurrencyID', String(query.currencyId));
  if (query.period) params.set('Period', query.period);
  if (query.sortOrder) params.set('SortOrder', String(query.sortOrder));
  if (query.page) params.set('Page', String(query.page));
  return params;
};

export const buildProductsUrl = (query: ProductsQuery): string => {
  const qs = buildProductsParams(query).toString();
  return qs ? `${API_PREFIX}/ka/products/?${qs}` : `${API_PREFIX}/ka/products/`;
};

export const buildProductsCountUrl = (query: ProductsQuery): string => {
  const qs = buildProductsParams(query).toString();
  return qs
    ? `${API_PREFIX}/ka/products/count?${qs}`
    : `${API_PREFIX}/ka/products/count`;
};

export interface ProductsResult {
  items: ApiProduct[];
  total: number;
  perPage: number;
  currentPage: number;
  totalPages: number;
}

const extractProducts = (raw: unknown): ProductsResult => {
  if (!raw || typeof raw !== 'object') {
    return { items: [], total: 0, perPage: 30, currentPage: 1, totalPages: 1 };
  }
  const data = raw as ApiProductsResponse;
  const items =
    data.data?.items ??
    data.items ??
    (Array.isArray(data) ? (data as unknown as ApiProduct[]) : []);
  const meta = data.data?.meta ?? data.meta;
  const total = meta?.total ?? data.data?.total ?? items.length;
  const perPage = meta?.per_page ?? items.length ?? 30;
  const currentPage = meta?.current_page ?? 1;
  const totalPages =
    meta?.last_page ??
    Math.max(1, Math.ceil(total / Math.max(perPage, 1)));
  return { items, total, perPage, currentPage, totalPages };
};

export const fetchProducts = async (
  query: ProductsQuery,
): Promise<ProductsResult> => {
  const raw = await json<unknown>(buildProductsUrl(query));
  return extractProducts(raw);
};

const toNumber = (value: unknown): number | null => {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
};

const extractCount = (raw: unknown): number => {
  const direct = toNumber(raw);
  if (direct !== null) return direct;
  if (!raw || typeof raw !== 'object') return 0;
  const data = raw as {
    data?: unknown;
    count?: unknown;
    total?: unknown;
    meta?: { total?: unknown };
  };
  // /products/count returns `{ data: [{ count: N }] }`; fall through to a
  // few other shapes just in case.
  const inner = Array.isArray(data.data)
    ? (data.data[0] as Record<string, unknown> | undefined)
    : (data.data as Record<string, unknown> | undefined);
  return (
    toNumber(inner?.count) ??
    toNumber(inner?.total) ??
    toNumber(inner?.meta && (inner.meta as { total?: unknown }).total) ??
    toNumber(data.data) ??
    toNumber(data.count) ??
    toNumber(data.total) ??
    toNumber(data.meta?.total) ??
    0
  );
};

export const fetchProductsCount = async (
  query: ProductsQuery,
): Promise<number> => {
  const raw = await json<unknown>(buildProductsCountUrl(query));
  return extractCount(raw);
};

export const buildProductImage = (product: ApiProduct, index = 1): string =>
  `${STATIC_PREFIX}/myauto/photos/${product.photo}/thumbs/${product.car_id}_${index}.jpg?v=${product.photo_ver ?? 0}`;
