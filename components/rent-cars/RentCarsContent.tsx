"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { fetchApi, buildQueryString } from "@/lib/api";
import { Button } from "@/components/ui/button";
import type { CarCardData } from "./CarCard";
import {
  CarFiltersSidebar,
  CarFiltersMobile,
  type FilterState,
  INITIAL_FILTERS,
  SORT_OPTIONS,
} from "./CarFilters";
import CarGrid from "./CarGrid";

interface PaginatedCarsResponse {
  cars: CarCardData[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface FilterOptionsResponse {
  brands: string[];
  districts: string[];
}

type SearchParamsLike = Pick<URLSearchParams, "get" | "toString">;

const DEFAULT_PAGE_SIZE = 12;

function getFiltersFromSearchParams(searchParams: SearchParamsLike): FilterState {
  return {
    search: searchParams.get("search") ?? "",
    brand: searchParams.get("brand") ?? "",
    transmission: searchParams.get("transmission") ?? "",
    fuelType: searchParams.get("fuelType") ?? "",
    minPrice: searchParams.get("minPrice") ?? "",
    maxPrice: searchParams.get("maxPrice") ?? "",
    seats: searchParams.get("seats") ?? "",
    sortBy: searchParams.get("sortBy") ?? INITIAL_FILTERS.sortBy,
    district: searchParams.get("district") ?? "",
    startDate: searchParams.get("startDate") ?? "",
    endDate: searchParams.get("endDate") ?? "",
  };
}

function getPageFromSearchParams(searchParams: SearchParamsLike): number {
  const rawPage = Number(searchParams.get("page") ?? "1");
  return Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
}

function buildListingSearchParams(filters: FilterState, page: number): string {
  const params = new URLSearchParams();

  if (filters.brand) params.set("brand", filters.brand);
  if (filters.transmission) params.set("transmission", filters.transmission);
  if (filters.fuelType) params.set("fuelType", filters.fuelType);
  if (filters.search) params.set("search", filters.search);
  if (filters.sortBy && filters.sortBy !== INITIAL_FILTERS.sortBy) {
    params.set("sortBy", filters.sortBy);
  }
  if (filters.minPrice) params.set("minPrice", filters.minPrice);
  if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
  if (filters.seats) params.set("seats", filters.seats);
  if (filters.district) params.set("district", filters.district);
  if (filters.startDate) params.set("startDate", filters.startDate);
  if (filters.endDate) params.set("endDate", filters.endDate);
  if (page > 1) params.set("page", String(page));

  return params.toString();
}

function areFiltersEqual(a: FilterState, b: FilterState): boolean {
  return (
    a.search === b.search &&
    a.brand === b.brand &&
    a.transmission === b.transmission &&
    a.fuelType === b.fuelType &&
    a.minPrice === b.minPrice &&
    a.maxPrice === b.maxPrice &&
    a.seats === b.seats &&
    a.sortBy === b.sortBy &&
    a.district === b.district &&
    a.startDate === b.startDate &&
    a.endDate === b.endDate
  );
}

function formatSortLabel(sortBy: string): string {
  return (
    SORT_OPTIONS.find((option) => option.value === sortBy)?.label ??
    "Newest First"
  );
}

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export default function RentCarsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsString = searchParams.toString();
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  const [filters, setFilters] = useState<FilterState>(() =>
    getFiltersFromSearchParams(searchParams),
  );
  const [page, setPage] = useState(() => getPageFromSearchParams(searchParams));
  const [brands, setBrands] = useState<string[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const [data, setData] = useState<PaginatedCarsResponse>({
    cars: [],
    total: 0,
    page: 1,
    limit: DEFAULT_PAGE_SIZE,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebounce(filters.search, 400);
  const debouncedMinPrice = useDebounce(filters.minPrice, 500);
  const debouncedMaxPrice = useDebounce(filters.maxPrice, 500);

  const priceRangeInvalid =
    filters.minPrice !== "" &&
    filters.maxPrice !== "" &&
    Number(filters.minPrice) > Number(filters.maxPrice);

  useEffect(() => {
    const nextFilters = getFiltersFromSearchParams(searchParams);
    const nextPage = getPageFromSearchParams(searchParams);

    setFilters((prev) => (areFiltersEqual(prev, nextFilters) ? prev : nextFilters));
    setPage((prev) => (prev === nextPage ? prev : nextPage));
  }, [searchParams, searchParamsString]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const nextSearch = buildListingSearchParams(filters, page);

    if (nextSearch === searchParamsString) return;

    router.replace(nextSearch ? `${pathname}?${nextSearch}` : pathname, {
      scroll: false,
    });
  }, [filters, page, pathname, router, searchParamsString]);

  useEffect(() => {
    fetchApi<FilterOptionsResponse>("/cars/filters")
      .then((res) => {
        setBrands(res.brands);
        setDistricts(res.districts ?? []);
      })
      .catch(() => {
        /* Silently fail — brands/districts just won't show */
      });
  }, []);

  const fetchCars = useCallback(async () => {
    abortRef.current?.abort();

    if (priceRangeInvalid) {
      abortRef.current = null;
      setIsLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    setError(null);

    const qs = buildQueryString({
      brand: filters.brand || undefined,
      transmission: filters.transmission || undefined,
      fuelType: filters.fuelType || undefined,
      search: debouncedSearch || undefined,
      sortBy: filters.sortBy !== "newest" ? filters.sortBy : undefined,
      minPrice: debouncedMinPrice ? Number(debouncedMinPrice) : undefined,
      maxPrice: debouncedMaxPrice ? Number(debouncedMaxPrice) : undefined,
      seats: filters.seats ? Number(filters.seats) : undefined,
      district: filters.district || undefined,
      startDate: filters.startDate || undefined,
      endDate: filters.endDate || undefined,
      page: page > 1 ? page : undefined,
      limit: DEFAULT_PAGE_SIZE,
    });

    try {
      const result = await fetchApi<PaginatedCarsResponse>(`/cars${qs}`, {
        signal: controller.signal,
      });
      if (!controller.signal.aborted) {
        setData(result);
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError(err instanceof Error ? err.message : "Failed to load cars");
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  }, [
    debouncedMaxPrice,
    debouncedMinPrice,
    debouncedSearch,
    filters.brand,
    filters.fuelType,
    filters.seats,
    filters.sortBy,
    filters.transmission,
    filters.district,
    filters.startDate,
    filters.endDate,
    page,
    priceRangeInvalid,
  ]);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  const handleFilterChange = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
      setPage(1);
    },
    [],
  );

  const handleReset = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  }, []);

  const handleRemoveFilter = useCallback(
    (key: keyof FilterState | "price" | "dates") => {
      if (key === "price") {
        setFilters((prev) => ({ ...prev, minPrice: "", maxPrice: "" }));
      } else if (key === "dates") {
        setFilters((prev) => ({ ...prev, startDate: "", endDate: "" }));
      } else {
        setFilters((prev) => ({ ...prev, [key]: INITIAL_FILTERS[key] }));
      }

      setPage(1);
    },
    [],
  );

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const activeCount = [
    filters.brand,
    filters.transmission,
    filters.fuelType,
    filters.search,
    filters.minPrice,
    filters.maxPrice,
    filters.seats,
    filters.district,
    filters.startDate,
  ].filter(Boolean).length;

  const hasFilters = activeCount > 0;

  const activeFilterChips = useMemo(() => {
    const chips: Array<{ key: keyof FilterState | "price" | "dates"; label: string }> = [];

    if (filters.search) chips.push({ key: "search", label: `Search: ${filters.search}` });
    if (filters.district) chips.push({ key: "district", label: `📍 ${filters.district}` });
    if (filters.startDate || filters.endDate) {
      const label =
        filters.startDate && filters.endDate
          ? `📅 ${filters.startDate} → ${filters.endDate}`
          : filters.startDate
            ? `📅 From ${filters.startDate}`
            : `📅 Until ${filters.endDate}`;
      chips.push({ key: "dates", label });
    }
    if (filters.brand) chips.push({ key: "brand", label: filters.brand });
    if (filters.transmission) {
      chips.push({
        key: "transmission",
        label:
          filters.transmission.charAt(0).toUpperCase() +
          filters.transmission.slice(1),
      });
    }
    if (filters.fuelType) {
      chips.push({
        key: "fuelType",
        label:
          filters.fuelType.charAt(0).toUpperCase() + filters.fuelType.slice(1),
      });
    }
    if (filters.seats) chips.push({ key: "seats", label: `${filters.seats}+ seats` });
    if (filters.minPrice || filters.maxPrice) {
      const label =
        filters.minPrice && filters.maxPrice
          ? `৳${filters.minPrice} - ৳${filters.maxPrice}/day`
          : filters.minPrice
            ? `From ৳${filters.minPrice}/day`
            : `Up to ৳${filters.maxPrice}/day`;
      chips.push({ key: "price", label });
    }

    return chips;
  }, [filters]);

  const quickFilters = useMemo(
    () => [
      {
        label: "Automatic",
        active: filters.transmission === "automatic",
        onClick: () =>
          handleFilterChange(
            "transmission",
            filters.transmission === "automatic" ? "" : "automatic",
          ),
      },
      {
        label: "Electric",
        active: filters.fuelType === "electric",
        onClick: () =>
          handleFilterChange(
            "fuelType",
            filters.fuelType === "electric" ? "" : "electric",
          ),
      },
      {
        label: "7+ Seats",
        active: filters.seats === "7",
        onClick: () => handleFilterChange("seats", filters.seats === "7" ? "" : "7"),
      },
      {
        label: "Under ৳5000/day",
        active: filters.maxPrice === "5000" && filters.minPrice === "",
        onClick: () => {
          handleFilterChange("minPrice", "");
          handleFilterChange(
            "maxPrice",
            filters.maxPrice === "5000" && filters.minPrice === "" ? "" : "5000",
          );
        },
      },
    ],
    [
      filters.fuelType,
      filters.maxPrice,
      filters.minPrice,
      filters.seats,
      filters.transmission,
      handleFilterChange,
    ],
  );

  const summaryStats = [
    {
      label: "Cars available",
      value: isLoading ? "..." : data.total.toLocaleString(),
      description: "Live results matching your current search",
    },
    {
      label: "Brands",
      value: brands.length.toString(),
      description: "Filter across a growing fleet",
    },
    {
      label: "Active filters",
      value: activeCount.toString(),
      description: hasFilters
        ? "Refine further or clear in one tap"
        : "Start with quick picks below",
    },
  ];

  return (
    <section className="py-8 lg:py-12 bg-background min-h-[60vh]">
      <div className="container mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-2">
                Browse Fleet
              </p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-display">
                Rent a <span className="text-primary">Car</span>
              </h1>
              <p className="text-sm text-muted-foreground mt-2 max-w-md">
                Find the perfect vehicle for your journey. Filter by brand,
                type, price, and more.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <CarFiltersMobile
                filters={filters}
                brands={brands}
                districts={districts}
                priceRangeInvalid={priceRangeInvalid}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                activeCount={activeCount}
              />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {summaryStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border/50 bg-card px-5 py-4 shadow-sm shadow-black/3 dark:shadow-none"
            >
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
                {stat.label}
              </p>
              <p className="text-2xl font-bold tracking-tight font-display mt-2">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{stat.description}</p>
            </div>
          ))}
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
            className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-sm text-destructive flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <span>{error}</span>
            <Button variant="outline" onClick={fetchCars} className="h-9 w-full sm:w-auto">
              Retry
            </Button>
          </motion.div>
        )}

        <div className="flex gap-8 items-start">
          <CarFiltersSidebar
            filters={filters}
            brands={brands}
            districts={districts}
            priceRangeInvalid={priceRangeInvalid}
            onFilterChange={handleFilterChange}
            onReset={handleReset}
            activeCount={activeCount}
          />

          <div className="flex-1 min-w-0" ref={resultsRef}>
            <div className="rounded-2xl border border-border/50 bg-card px-5 py-4 mb-5 shadow-sm shadow-black/3 dark:shadow-none">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {isLoading
                      ? "Finding the best cars for your trip..."
                      : `${data.total.toLocaleString()} cars found · Page ${data.page} of ${Math.max(data.totalPages, 1)}`}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Sorted by <span className="font-medium text-foreground">{formatSortLabel(filters.sortBy)}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="rent-cars-sort"
                      className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground"
                    >
                      Sort
                    </label>
                    <select
                      id="rent-cars-sort"
                      value={filters.sortBy}
                      onChange={(event) => handleFilterChange("sortBy", event.target.value)}
                      className="h-10 rounded-xl border border-border/60 bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {hasFilters && (
                    <Button variant="outline" onClick={handleReset} className="h-10">
                      Clear all filters
                    </Button>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground mb-2">
                  Quick picks
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickFilters.map((quickFilter) => (
                    <button
                      key={quickFilter.label}
                      type="button"
                      aria-pressed={quickFilter.active}
                      onClick={quickFilter.onClick}
                      className={`rounded-full border px-3 py-2 text-xs font-medium transition-colors ${
                        quickFilter.active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border/60 bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {quickFilter.label}
                    </button>
                  ))}
                </div>
              </div>

              {activeFilterChips.length > 0 && (
                <div className="mt-4 border-t border-border/50 pt-4">
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground mb-2">
                    Active filters
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeFilterChips.map((chip) => (
                      <button
                        key={`${chip.key}-${chip.label}`}
                        type="button"
                        onClick={() => handleRemoveFilter(chip.key)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/8 px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary/40 hover:bg-primary/12"
                      >
                        {chip.label}
                        <X size={12} className="text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <CarGrid
              cars={data.cars}
              total={data.total}
              page={data.page}
              totalPages={data.totalPages}
              isLoading={isLoading}
              hasFilters={hasFilters}
              onPageChange={handlePageChange}
              onResetFilters={handleReset}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
