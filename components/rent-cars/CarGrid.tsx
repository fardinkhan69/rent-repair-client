"use client";

import { motion } from "framer-motion";
import { CarFront, SearchX } from "lucide-react";
import CarCard, { type CarCardData } from "./CarCard";
import { Button } from "@/components/ui/button";

/* ────────────── Skeleton card ────────────── */

function CarCardSkeleton() {
  return (
    <div className="bg-card border border-border/50 rounded-xl overflow-hidden animate-pulse">
      <div className="h-[200px] bg-secondary/60" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between">
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-secondary/80 rounded w-3/4" />
            <div className="h-3 bg-secondary/60 rounded w-1/2" />
          </div>
          <div className="space-y-1.5 text-right">
            <div className="h-5 bg-secondary/80 rounded w-16 ml-auto" />
            <div className="h-2.5 bg-secondary/60 rounded w-10 ml-auto" />
          </div>
        </div>
        <div className="pt-3 border-t border-border/30">
          <div className="grid grid-cols-2 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-3.5 bg-secondary/60 rounded w-20" />
            ))}
          </div>
        </div>
        <div className="h-10 bg-secondary/70 rounded-lg" />
      </div>
    </div>
  );
}

/* ────────────── Empty state ────────────── */

function EmptyState({ hasFilters, onReset }: { hasFilters: boolean; onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-secondary/80 flex items-center justify-center mb-5">
        {hasFilters ? (
          <SearchX size={28} className="text-muted-foreground" strokeWidth={1.5} />
        ) : (
          <CarFront size={28} className="text-muted-foreground" strokeWidth={1.5} />
        )}
      </div>
      <h3 className="text-lg font-bold font-display mb-2">
        {hasFilters ? "No cars match your filters" : "No cars available"}
      </h3>
      <p className="text-sm text-muted-foreground max-w-sm">
        {hasFilters
          ? "Try adjusting your search criteria or removing some filters to see more results."
          : "Check back soon — new cars are being added regularly."}
      </p>
      {hasFilters && (
        <Button
          variant="outline"
          onClick={onReset}
          className="mt-5 h-9 rounded-lg text-sm"
        >
          Clear All Filters
        </Button>
      )}
    </motion.div>
  );
}

/* ────────────── Pagination ────────────── */

function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  const pages: (number | "...")[] = [];
  const delta = 2;

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= page - delta && i <= page + delta)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <nav
      aria-label="Cars pagination"
      className="flex flex-col items-center gap-3 mt-10"
    >
      <p className="text-xs text-muted-foreground">
        Page <span className="font-semibold text-foreground">{page}</span> of{" "}
        <span className="font-semibold text-foreground">{totalPages}</span>
      </p>
      <div className="flex items-center justify-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Go to previous page"
          className="h-8 px-3 rounded-lg text-xs border-border/60"
        >
          Previous
        </Button>
        {pages.map((p, i) =>
          p === "..." ? (
            <span
              key={`ellipsis-${i}`}
              aria-hidden="true"
              className="w-8 h-8 flex items-center justify-center text-xs text-muted-foreground"
            >
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p as number)}
              aria-label={`Go to page ${p}`}
              aria-current={p === page ? "page" : undefined}
              className={`w-8 h-8 rounded-lg text-xs font-medium transition-all duration-200 ${
                p === page
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {p}
            </button>
          ),
        )}
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Go to next page"
          className="h-8 px-3 rounded-lg text-xs border-border/60"
        >
          Next
        </Button>
      </div>
    </nav>
  );
}

/* ────────────── Main grid ────────────── */

interface CarGridProps {
  cars: CarCardData[];
  total: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  hasFilters: boolean;
  onPageChange: (page: number) => void;
  onResetFilters: () => void;
}

export default function CarGrid({
  cars,
  total,
  page,
  totalPages,
  isLoading,
  hasFilters,
  onPageChange,
  onResetFilters,
}: CarGridProps) {
  if (isLoading) {
    return (
      <div>
        <div className="h-5 bg-secondary/60 rounded w-32 mb-6 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <CarCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (cars.length === 0) {
    return <EmptyState hasFilters={hasFilters} onReset={onResetFilters} />;
  }

  return (
    <div aria-busy={isLoading} aria-live="polite">
      {/* Result count */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-sm text-muted-foreground mb-5"
      >
        Showing{" "}
        <span className="font-semibold text-foreground">{cars.length}</span> of{" "}
        <span className="font-semibold text-foreground">{total}</span> cars · Page{" "}
        <span className="font-semibold text-foreground">{page}</span>
      </motion.p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {cars.map((car, i) => (
          <CarCard key={car.id} car={car} index={i} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  );
}
