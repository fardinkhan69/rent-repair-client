"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { CalendarCheck, Clock, Users, ArrowRight, Banknote } from "lucide-react";
import { getAllMyBookings, type RideBooking } from "@/lib/ride-offer-api";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const statusConfig: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  CONFIRMED: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  REJECTED: "bg-red-500/10 text-red-500 border-red-500/20",
  CANCELLED: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  NEGOTIATING: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  COMPLETED: "bg-teal-500/10 text-teal-600 border-teal-500/20",
};

export default function DriverBookingsPage() {
  const [bookings, setBookings] = useState<RideBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  const fetchBookings = useCallback(async () => {
    try {
      const data = await getAllMyBookings();
      setBookings(data);
    } catch {
      // handle inline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  const statuses = ["all", "PENDING", "CONFIRMED", "REJECTED", "COMPLETED"];
  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  const formatDate = (s: string) =>
    new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <CalendarCheck size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">Bookings</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          All incoming booking requests across your ride listings
        </p>
      </div>

      {/* Status filter */}
      <div className="flex flex-wrap gap-2">
        {statuses.map((s) => {
          const count = s === "all" ? bookings.length : bookings.filter((b) => b.status === s).length;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                filter === s
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-muted-foreground bg-card"
              }`}
            >
              {s === "all" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()} ({count})
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <CalendarCheck size={48} className="text-muted-foreground/30 mb-4" />
          <p className="text-sm text-muted-foreground">No bookings found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((booking) => (
            <div
              key={booking.id}
              className="rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  {booking.offerTitle && (
                    <Link
                      href={`/driver/rides/${booking.rideOfferId}`}
                      className="text-xs text-primary hover:underline font-medium"
                    >
                      {booking.offerTitle}
                    </Link>
                  )}
                  <p className="text-sm font-semibold mt-0.5">
                    {booking.riderName ?? "Anonymous Rider"}
                  </p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground flex-wrap">
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {formatDate(booking.rideDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={11} /> {booking.seatCount} seat{booking.seatCount !== 1 ? "s" : ""}
                    </span>
                    <span className="flex items-center gap-1">
                      <Banknote size={11} />
                      {booking.riderInitialOfferTotal
                        ? `৳${Number(booking.riderInitialOfferTotal).toLocaleString()} (offered)`
                        : `৳${(Number(booking.listedPricePerSeatSnapshot) * booking.seatCount).toLocaleString()}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{booking.pickupArea}</span>
                    <ArrowRight size={11} />
                    <span className="font-medium text-foreground">{booking.dropoffArea}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <Badge
                    variant="outline"
                    className={`text-[10px] ${statusConfig[booking.status] ?? ""}`}
                  >
                    {booking.status}
                  </Badge>
                  <Link
                    href={`/driver/rides/${booking.rideOfferId}`}
                    className="text-[10px] text-primary hover:underline"
                  >
                    View Offer →
                  </Link>
                </div>
              </div>
              {booking.riderNote && (
                <div className="mt-3 bg-muted/40 rounded-lg px-3 py-1.5 text-xs text-muted-foreground italic">
                  "{booking.riderNote}"
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
