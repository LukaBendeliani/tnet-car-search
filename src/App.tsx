import React, { useEffect, useMemo, useState } from 'react';
import { Header } from './components/layout/Header';
import { Breadcrumb } from './components/layout/Breadcrumb';
import { FilterSidebar } from './components/filters/FilterSidebar';
import { MobileFilterDrawer } from './components/filters/MobileFilterDrawer';
import { CarList } from './components/listings/CarList';
import { FilterState } from './types';
import { useManufacturers } from './hooks/useManufacturers';
import { useCategories } from './hooks/useCategories';
import { useProducts } from './hooks/useProducts';
import { usePreviewCount } from './hooks/usePreviewCount';
import {
  PeriodCode,
  ProductsQuery,
  SortOrder,
  VehicleTypeId,
} from './api/types';
import { adaptProduct } from './api/adapt';
import { formatNumber } from './utils/format';

const initialFilterState: FilterState = {
  vehicleType: 'car',
  dealType: 'sale',
  manufacturerId: '',
  categoryId: '',
  price: { from: '', to: '' },
  currency: 'GEL',
};

const vehicleTypeIdMap: Record<FilterState['vehicleType'], VehicleTypeId> = {
  car: 0,
  truck: 1,
  moto: 2,
};

const toQuery = (
  filters: FilterState,
  sortOrder: SortOrder,
  period: PeriodCode | '',
  page: number,
): ProductsQuery => ({
  forRent: filters.dealType === 'rent' ? 1 : 0,
  typeId: vehicleTypeIdMap[filters.vehicleType],
  manIds: filters.manufacturerId ? [filters.manufacturerId] : undefined,
  catIds: filters.categoryId ? [filters.categoryId] : undefined,
  priceFrom: filters.price.from || undefined,
  priceTo: filters.price.to || undefined,
  currencyId: filters.currency === 'USD' ? 2 : 1,
  period: period || undefined,
  sortOrder,
  page,
});

function App() {
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(
    initialFilterState,
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>(1);
  const [period, setPeriod] = useState<PeriodCode | ''>('');
  const [page, setPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const manufacturersQuery = useManufacturers();
  const categoriesQuery = useCategories();

  const productsQuery = useMemo(
    () => toQuery(appliedFilters, sortOrder, period, page),
    [appliedFilters, sortOrder, period, page],
  );
  const products = useProducts(productsQuery);

  // Live "what would this search return" count for the search button.
  const previewQuery = useMemo(
    () => toQuery(filters, sortOrder, period, 1),
    [filters, sortOrder, period],
  );
  const { count: previewCount, loading: previewLoading } =
    usePreviewCount(previewQuery);

  useEffect(() => {
    setPage(1);
  }, [appliedFilters, sortOrder, period]);

  const handleSubmit = () => {
    setAppliedFilters(filters);
    setIsMobileFilterOpen(false);
  };

  const categoryById = useMemo(() => {
    const map: Record<string, string> = {};
    categoriesQuery.items.forEach((item) => {
      map[item.id] = item.name;
    });
    return map;
  }, [categoriesQuery.items]);

  const cars = useMemo(() => {
    const adapted = (products.data?.items ?? []).map((item) =>
      adaptProduct(
        item,
        appliedFilters.currency,
        item.category_id !== undefined
          ? categoryById[String(item.category_id)]
          : undefined,
      ),
    );
    // Stable sort: S-VIP (3) → VIP+ (2) → VIP (1) → regular (0). Items with
    // equal tier keep the API's order.
    return [...adapted].sort((a, b) => b.vipTier - a.vipTier);
  }, [products.data, appliedFilters.currency, categoryById]);
  const totalCount = products.data?.total ?? cars.length;
  const totalPages = products.data?.totalPages ?? 1;

  // Pills summarising the currently applied filters. Each carries its own
  // removal callback that resets the corresponding field to its default and
  // re-fires the search.
  const filterPills = useMemo(() => {
    type Pill = { key: string; label: string; onRemove: () => void };
    const pills: Pill[] = [];

    const update = (patch: Partial<FilterState>) => {
      const next = { ...appliedFilters, ...patch };
      setFilters(next);
      setAppliedFilters(next);
    };

    pills.push({
      key: 'dealType',
      label: appliedFilters.dealType === 'rent' ? 'ქირავდება' : 'იყიდება',
      onRemove: () => update({ dealType: 'sale' }),
    });

    if (appliedFilters.manufacturerId) {
      const m = manufacturersQuery.items.find(
        (item) => item.id === appliedFilters.manufacturerId,
      );
      if (m) {
        pills.push({
          key: 'manufacturer',
          label: m.name,
          onRemove: () => update({ manufacturerId: '' }),
        });
      }
    }

    if (appliedFilters.categoryId) {
      const c = categoriesQuery.items.find(
        (item) => item.id === appliedFilters.categoryId,
      );
      if (c) {
        pills.push({
          key: 'category',
          label: c.name,
          onRemove: () => update({ categoryId: '' }),
        });
      }
    }

    const { from, to } = appliedFilters.price;
    if (from || to) {
      const symbol = appliedFilters.currency === 'GEL' ? '₾' : '$';
      const fromLabel = from ? formatNumber(Number(from)) : '0';
      const toLabel = to ? formatNumber(Number(to)) : '∞';
      pills.push({
        key: 'price',
        label: `${fromLabel} – ${toLabel} ${symbol}`,
        onRemove: () => update({ price: { from: '', to: '' } }),
      });
    }

    return pills;
  }, [appliedFilters, manufacturersQuery.items, categoriesQuery.items]);

  return (
    <div className="min-h-screen bg-white md:bg-[#F2F2F6] pb-20">
      <Header />

      <main className="container px-0 md:px-4 pt-0 md:pt-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-1 md:gap-6  xl:grid-cols-[300px_1fr]">
          <aside className="hidden md:block">
            <div className="sticky top-24 space-y-4">
              <Breadcrumb
                items={[
                  { label: 'მთავარი', href: '/' },
                  { label: 'მანქანები', href: '/cars' },
                  { label: 'ძებნა' },
                ]}
              />
              <FilterSidebar
                state={filters}
                onChange={setFilters}
                onSubmit={handleSubmit}
                resultCount={previewCount ?? totalCount}
                resultLoading={previewLoading}
                manufacturers={manufacturersQuery.items}
                categories={categoriesQuery.items}
                manufacturersLoading={manufacturersQuery.loading}
                categoriesLoading={categoriesQuery.loading}
              />
            </div>
          </aside>

          <CarList
            cars={cars}
            currency={appliedFilters.currency}
            totalCount={totalCount}
            loading={products.loading}
            error={products.error}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            period={period}
            onPeriodChange={setPeriod}
            onOpenMobileFilters={() => setIsMobileFilterOpen(true)}
            filterPills={filterPills}
            onRetry={products.reload}
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </main>

      <MobileFilterDrawer
        open={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
      >
        <FilterSidebar
          state={filters}
          onChange={setFilters}
          onSubmit={handleSubmit}
          resultCount={previewCount ?? totalCount}
          resultLoading={previewLoading}
          manufacturers={manufacturersQuery.items}
          categories={categoriesQuery.items}
          manufacturersLoading={manufacturersQuery.loading}
          categoriesLoading={categoriesQuery.loading}
        />
      </MobileFilterDrawer>
    </div>
  );
}

export default App;
