"use client";

import { useEffect, useState, useCallback } from "react";
import { CalendarCheck } from "lucide-react";
import {
  getAdminRentalBookings,
  getAdminRepairBookings,
  type AdminRentalBooking,
  type AdminRepairBooking,
} from "@/lib/admin-api";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const rentalStatusBadge: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  APPROVED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  REJECTED: "bg-red-500/10 text-red-500 border-red-500/20",
  CANCELLED: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  COMPLETED: "bg-blue-500/10 text-blue-500 border-blue-500/20",
};

const repairStatusBadge: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  APPROVED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  REJECTED: "bg-red-500/10 text-red-500 border-red-500/20",
  CANCELLED: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  IN_PROGRESS: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  READY_FOR_PICKUP: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  COMPLETED: "bg-teal-500/10 text-teal-500 border-teal-500/20",
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const formatAmount = (val: string | null) =>
  val ? `৳${Number(val).toLocaleString()}` : "—";

function RentalBookingsTable({
  bookings,
  loading,
  error,
}: {
  bookings: AdminRentalBooking[];
  loading: boolean;
  error: string | null;
}) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
        <p className="text-sm text-destructive">{error}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30 hover:bg-muted/30">
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Car
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Renter
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Owner
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Dates
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Amount
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-10 text-muted-foreground"
              >
                No rental bookings found
              </TableCell>
            </TableRow>
          ) : (
            bookings.map((booking) => (
              <TableRow
                key={booking.id}
                className="hover:bg-muted/20 transition-colors"
              >
                <TableCell className="text-sm font-medium">
                  {booking.carTitle ?? "—"}
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{booking.renterName ?? "—"}</p>
                    <p className="text-xs text-muted-foreground">
                      {booking.renterEmail}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{booking.ownerName ?? "—"}</p>
                    <p className="text-xs text-muted-foreground">
                      {booking.ownerEmail}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {formatDate(booking.startDate)} → {formatDate(booking.endDate)}
                  <br />
                  <span className="text-foreground font-medium">
                    {booking.totalDays} days
                  </span>
                </TableCell>
                <TableCell className="text-sm font-medium">
                  {formatAmount(booking.totalAmountEstimate)}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={rentalStatusBadge[booking.status] ?? ""}
                  >
                    {booking.status.replace("_", " ")}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

function RepairBookingsTable({
  bookings,
  loading,
  error,
}: {
  bookings: AdminRepairBooking[];
  loading: boolean;
  error: string | null;
}) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
        <p className="text-sm text-destructive">{error}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30 hover:bg-muted/30">
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Vehicle
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Customer
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Shop
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Date
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Estimate
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-10 text-muted-foreground"
              >
                No repair bookings found
              </TableCell>
            </TableRow>
          ) : (
            bookings.map((booking) => (
              <TableRow
                key={booking.id}
                className="hover:bg-muted/20 transition-colors"
              >
                <TableCell className="text-sm font-medium">
                  {booking.vehicleName}
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{booking.customerName ?? "—"}</p>
                    <p className="text-xs text-muted-foreground">
                      {booking.customerEmail}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="text-sm">
                  {booking.shopName ?? "—"}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatDate(booking.requestedDate)}
                </TableCell>
                <TableCell className="text-sm font-medium">
                  {formatAmount(booking.estimatedPrice)}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={repairStatusBadge[booking.status] ?? ""}
                  >
                    {booking.status.replace(/_/g, " ")}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default function AdminBookingsPage() {
  const [rentalBookings, setRentalBookings] = useState<AdminRentalBooking[]>(
    []
  );
  const [repairBookings, setRepairBookings] = useState<AdminRepairBooking[]>(
    []
  );
  const [rentalLoading, setRentalLoading] = useState(true);
  const [repairLoading, setRepairLoading] = useState(true);
  const [rentalError, setRentalError] = useState<string | null>(null);
  const [repairError, setRepairError] = useState<string | null>(null);

  const fetchRentals = useCallback(async () => {
    try {
      const data = await getAdminRentalBookings();
      setRentalBookings(data);
    } catch (err) {
      setRentalError(
        err instanceof Error ? err.message : "Failed to load rental bookings"
      );
    } finally {
      setRentalLoading(false);
    }
  }, []);

  const fetchRepairs = useCallback(async () => {
    try {
      const data = await getAdminRepairBookings();
      setRepairBookings(data);
    } catch (err) {
      setRepairError(
        err instanceof Error ? err.message : "Failed to load repair bookings"
      );
    } finally {
      setRepairLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRentals();
    fetchRepairs();
  }, [fetchRentals, fetchRepairs]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <CalendarCheck size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">
            Bookings
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Review all rental and repair bookings across the platform
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="rentals" className="space-y-4">
        <TabsList className="bg-muted/40">
          <TabsTrigger value="rentals" className="text-xs">
            Rental Bookings ({rentalBookings.length})
          </TabsTrigger>
          <TabsTrigger value="repairs" className="text-xs">
            Repair Bookings ({repairBookings.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="rentals" className="mt-0">
          <RentalBookingsTable
            bookings={rentalBookings}
            loading={rentalLoading}
            error={rentalError}
          />
        </TabsContent>

        <TabsContent value="repairs" className="mt-0">
          <RepairBookingsTable
            bookings={repairBookings}
            loading={repairLoading}
            error={repairError}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
