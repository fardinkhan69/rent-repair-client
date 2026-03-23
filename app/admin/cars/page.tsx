"use client";

import { useEffect, useState, useCallback } from "react";
import { Car, Ban, Search } from "lucide-react";
import { getAdminCars, suspendCarListing, type AdminCar } from "@/lib/admin-api";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";

export default function AdminCarsPage() {
  const [cars, setCars] = useState<AdminCar[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "suspended">("all");

  const fetchCars = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAdminCars();
      setCars(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load cars");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  const handleSuspend = async (carId: string) => {
    try {
      await suspendCarListing(carId);
      setCars((prev) =>
        prev.map((c) => (c.id === carId ? { ...c, isActive: false } : c))
      );
    } catch {
      // handle error
    }
  };

  const filtered = cars
    .filter((c) => {
      if (filter === "active") return c.isActive;
      if (filter === "suspended") return !c.isActive;
      return true;
    })
    .filter(
      (c) =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.brand.toLowerCase().includes(search.toLowerCase()) ||
        (c.ownerName?.toLowerCase().includes(search.toLowerCase()) ?? false)
    );

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const formatRate = (rate: string) =>
    `৳${Number(rate).toLocaleString()}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Car size={20} className="text-primary" />
            <h1 className="text-2xl font-bold tracking-tight font-display">
              Cars
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Moderate car listings across the platform
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg border border-border overflow-hidden bg-muted/20 text-xs">
            {(["all", "active", "suspended"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 font-medium capitalize transition-colors ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative w-56">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      ) : (
        <div className="rounded-xl border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="text-xs font-semibold uppercase tracking-wider">
                  Car
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider">
                  Owner
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider">
                  Location
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider">
                  Rate/Day
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider">
                  Status
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider">
                  Listed
                </TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-10 text-muted-foreground"
                  >
                    No cars found
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((car) => (
                  <TableRow
                    key={car.id}
                    className="hover:bg-muted/20 transition-colors"
                  >
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">{car.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {car.brand} {car.model} · {car.year}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{car.ownerName ?? "—"}</p>
                        <p className="text-xs text-muted-foreground">
                          {car.ownerEmail}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {car.locationDistrict}, {car.locationDivision}
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {formatRate(car.dailyRate)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          car.isActive
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                            : "bg-red-500/10 text-red-500 border-red-500/20"
                        }
                      >
                        {car.isActive ? "Active" : "Suspended"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(car.createdAt)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-md hover:bg-muted transition-colors">
                            <MoreHorizontal size={16} />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleSuspend(car.id)}
                            disabled={!car.isActive}
                            className="text-destructive focus:text-destructive"
                          >
                            <Ban size={14} className="mr-2" />
                            Suspend Listing
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
