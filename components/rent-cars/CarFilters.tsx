"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ───────────── Filter state type ─────────────── */

export interface FilterState {
  search: string;
  brand: string;
  transmission: string;
  fuelType: string;
  minPrice: string;
  maxPrice: string;
  seats: string;
  sortBy: string;
  district: string;
  startDate: string;
  endDate: string;
}

export const INITIAL_FILTERS: FilterState = {
  search: "",
  brand: "",
  transmission: "",
  fuelType: "",
  minPrice: "",
  maxPrice: "",
  seats: "",
  sortBy: "newest",
  district: "",
  startDate: "",
  endDate: "",
};

/* ───────────── Option lists ─────────────── */

const TRANSMISSIONS = [
  { value: "", label: "All" },
  { value: "automatic", label: "Automatic" },
  { value: "manual", label: "Manual" },
];

const FUEL_TYPES = [
  { value: "", label: "All" },
  { value: "petrol", label: "Petrol" },
  { value: "diesel", label: "Diesel" },
  { value: "electric", label: "Electric" },
  { value: "hybrid", label: "Hybrid" },
  { value: "cng", label: "CNG" },
];

const SEAT_OPTIONS = [
  { value: "", label: "Any" },
  { value: "2", label: "2+" },
  { value: "4", label: "4+" },
  { value: "5", label: "5+" },
  { value: "7", label: "7+" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

/* ───────────── Collapsible section ─────────────── */

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const sectionId = useId();

  return (
    <div className="border-b border-border/40 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={sectionId}
        className="flex items-center justify-between w-full py-3.5 text-xs font-semibold tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
      >
        {title}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={sectionId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────────── Choice pills ─────────────── */

function PillGroup({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
          className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all duration-200 border ${
            value === opt.value
              ? "bg-primary text-primary-foreground border-primary shadow-sm"
              : "bg-secondary/50 text-muted-foreground border-border/50 hover:bg-secondary hover:text-foreground hover:border-border"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

/* ───────────── Filter panel content ─────────────── */

interface FilterPanelContentProps {
  filters: FilterState;
  brands: string[];
  districts: string[];
  priceRangeInvalid?: boolean;
  onFilterChange: <K extends keyof FilterState>(
    key: K,
    value: FilterState[K],
  ) => void;
  onReset: () => void;
  activeCount: number;
}

function FilterPanelContent({
  filters,
  brands,
  districts,
  priceRangeInvalid,
  onFilterChange,
  onReset,
  activeCount,
}: FilterPanelContentProps) {
  const brandOptions = [
    { value: "", label: "All Brands" },
    ...brands.map((b) => ({ value: b, label: b })),
  ];

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-0">
      {/* Search */}
      <div className="pb-4 border-b border-border/40">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search cars..."
            aria-label="Search cars"
            value={filters.search}
            onChange={(e) => onFilterChange("search", e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 text-sm bg-secondary/50 border border-border/50 rounded-lg placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      {/* Sort */}
      <FilterSection title="Sort By" defaultOpen={false}>
        <select
          value={filters.sortBy}
          aria-label="Sort cars"
          onChange={(e) => onFilterChange("sortBy", e.target.value)}
          className="w-full py-2 px-3 text-sm bg-secondary/50 border border-border/50 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </FilterSection>

      {/* Location (District) */}
      {districts.length > 0 && (
        <FilterSection title="Location">
          <select
            value={filters.district}
            aria-label="Filter by district"
            onChange={(e) => onFilterChange("district", e.target.value)}
            className="w-full py-2 px-3 text-sm bg-secondary/50 border border-border/50 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
          >
            <option value="">All Locations</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </FilterSection>
      )}

      {/* Rental Period */}
      <FilterSection title="Rental Period" defaultOpen={!!(filters.startDate || filters.endDate)}>
        <div className="space-y-2">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-muted-foreground">From</label>
            <input
              type="date"
              value={filters.startDate}
              min={today}
              aria-label="Rental start date"
              onChange={(e) => {
                onFilterChange("startDate", e.target.value);
                if (filters.endDate && e.target.value > filters.endDate) {
                  onFilterChange("endDate", "");
                }
              }}
              className="w-full py-2 px-3 text-sm bg-secondary/50 border border-border/50 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-muted-foreground">To</label>
            <input
              type="date"
              value={filters.endDate}
              min={filters.startDate || today}
              aria-label="Rental end date"
              onChange={(e) => onFilterChange("endDate", e.target.value)}
              className="w-full py-2 px-3 text-sm bg-secondary/50 border border-border/50 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
            />
          </div>
        </div>
      </FilterSection>

      {/* Brand */}
      {brands.length > 0 && (
        <FilterSection title="Brand">
          <PillGroup
            options={brandOptions}
            value={filters.brand}
            onChange={(v) => onFilterChange("brand", v)}
          />
        </FilterSection>
      )}

      {/* Transmission */}
      <FilterSection title="Transmission">
        <PillGroup
          options={TRANSMISSIONS}
          value={filters.transmission}
          onChange={(v) => onFilterChange("transmission", v)}
        />
      </FilterSection>

      {/* Fuel Type */}
      <FilterSection title="Fuel Type">
        <PillGroup
          options={FUEL_TYPES}
          value={filters.fuelType}
          onChange={(v) => onFilterChange("fuelType", v)}
        />
      </FilterSection>

      {/* Seats */}
      <FilterSection title="Seats">
        <PillGroup
          options={SEAT_OPTIONS}
          value={filters.seats}
          onChange={(v) => onFilterChange("seats", v)}
        />
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range (৳/day)">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            aria-label="Minimum daily price"
            value={filters.minPrice}
            onChange={(e) => onFilterChange("minPrice", e.target.value)}
            min={0}
            className="w-full py-2 px-3 text-sm bg-secondary/50 border border-border/50 rounded-lg placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
          />
          <span className="text-muted-foreground text-xs shrink-0">to</span>
          <input
            type="number"
            placeholder="Max"
            aria-label="Maximum daily price"
            value={filters.maxPrice}
            onChange={(e) => onFilterChange("maxPrice", e.target.value)}
            min={0}
            className="w-full py-2 px-3 text-sm bg-secondary/50 border border-border/50 rounded-lg placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
          />
        </div>
        {priceRangeInvalid && (
          <p className="mt-2 text-[11px] text-destructive">
            Minimum price should be lower than maximum price.
          </p>
        )}
      </FilterSection>

      {/* Reset */}
      {activeCount > 0 && (
        <div className="pt-4">
          <Button
            variant="outline"
            onClick={onReset}
            className="w-full gap-2 text-sm h-9 rounded-lg border-border/70"
          >
            <RotateCcw size={14} />
            Reset Filters ({activeCount})
          </Button>
        </div>
      )}
    </div>
  );
}

/* ───────────── Main exports ─────────────── */

interface CarFiltersProps {
  filters: FilterState;
  brands: string[];
  districts: string[];
  priceRangeInvalid?: boolean;
  onFilterChange: <K extends keyof FilterState>(
    key: K,
    value: FilterState[K],
  ) => void;
  onReset: () => void;
  activeCount: number;
}

/** Desktop sidebar */
export function CarFiltersSidebar(props: CarFiltersProps) {
  return (
    <aside className="hidden lg:block w-[280px] shrink-0">
      <div className="sticky top-24 bg-card border border-border/50 rounded-xl p-5 shadow-sm shadow-black/3 dark:shadow-none">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-primary" />
            <h2 className="text-sm font-bold tracking-tight font-display">
              Filters
            </h2>
          </div>
          {props.activeCount > 0 && (
            <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
              {props.activeCount}
            </span>
          )}
        </div>
        {props.activeCount > 0 && (
          <p className="text-xs text-muted-foreground mb-4">
            Refine your results and clear filters any time.
          </p>
        )}
        <FilterPanelContent {...props} />
      </div>
    </aside>
  );
}

/** Mobile filter toggle + slide-over */
export function CarFiltersMobile(props: CarFiltersProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="lg:hidden gap-2 h-9 rounded-lg border-border/70 text-sm relative"
      >
        <SlidersHorizontal size={14} />
        Filters
        {props.activeCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
            {props.activeCount}
          </span>
        )}
      </Button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-filters-title"
              className="fixed inset-y-0 left-0 w-[320px] max-w-[85vw] bg-card z-50 lg:hidden overflow-y-auto shadow-2xl"
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal size={16} className="text-primary" />
                    <h2
                      id="mobile-filters-title"
                      className="text-sm font-bold tracking-tight font-display"
                    >
                      Filters
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close filters"
                    className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="mb-4 rounded-xl border border-border/50 bg-secondary/30 px-3 py-2.5 text-xs text-muted-foreground">
                  {props.activeCount > 0
                    ? `${props.activeCount} filter${props.activeCount > 1 ? "s" : ""} active`
                    : "Use filters to narrow down your ideal car faster."}
                </div>
                <FilterPanelContent {...props} />
                <div className="mt-4">
                  <Button
                    onClick={() => setOpen(false)}
                    className="w-full h-10 bg-primary hover:bg-accent-orange-hover text-primary-foreground font-semibold rounded-lg"
                  >
                    Show Results
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
