"use client";

import { useEffect, useState, useCallback } from "react";
import { Car, Calendar, Clock, Ban } from "lucide-react";
import { getMyRentalBookings, cancelRentalBooking, type RentalBooking } from "@/lib/dashboard-api";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const statusConfig: Record<string, { label: string; cls: string }> = {
  PENDING: { label: "Pending", cls: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
  APPROVED: { label: "Approved", cls: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  REJECTED: { label: "Rejected", cls: "bg-red-500/10 text-red-500 border-red-500/20" },
  CANCELLED: { label: "Cancelled", cls: "bg-gray-500/10 text-gray-500 border-gray-500/20" },
  COMPLETED: { label: "Completed", cls: "bg-teal-500/10 text-teal-600 border-teal-500/20" },
};

export default function RentalsPage() {
  const [bookings, setBookings] = useState<RentalBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetch = useCallback(async () => {
    try { setBookings(await getMyRentalBookings()); } catch {} finally { setLoading(false); }
  }, []);
  useEffect(() => { fetch(); }, [fetch]);

  const handleCancel = async (id: string) => {
    await cancelRentalBooking(id);
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "CANCELLED" } : b)));
  };

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);
  const fmtDate = (s: string) => new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Car size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">My Rentals</h1>
        </div>
        <p className="text-sm text-muted-foreground">{bookings.length} booking{bookings.length !== 1 ? "s" : ""}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {["all", "PENDING", "APPROVED", "REJECTED", "CANCELLED", "COMPLETED"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              filter === s ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-muted-foreground bg-card"
            }`}
          >
            {s === "all" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <Car size={48} className="text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-sm">No rental bookings found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => {
            const st = statusConfig[b.status] ?? { label: b.status, cls: "" };
            return (
              <div key={b.id} className="rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-semibold text-sm">{b.carTitle || `${b.carBrand} ${b.carModel}`}</h3>
                    {b.ownerName && <p className="text-xs text-muted-foreground mt-0.5">Owner: {b.ownerName}</p>}
                  </div>
                  <Badge variant="outline" className={`text-[10px] ${st.cls}`}>{st.label}</Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="space-y-0.5">
                    <p className="text-muted-foreground">Start</p>
                    <p className="font-medium flex items-center gap-1"><Calendar size={11} /> {fmtDate(b.startDate)}</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-muted-foreground">End</p>
                    <p className="font-medium flex items-center gap-1"><Calendar size={11} /> {fmtDate(b.endDate)}</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-medium">{b.totalDays} day{b.totalDays !== 1 ? "s" : ""}</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-muted-foreground">Total</p>
                    <p className="font-bold text-primary">৳{Number(b.totalAmountEstimate).toLocaleString()}</p>
                  </div>
                </div>

                {b.pickupNote && (
                  <div className="mt-3 bg-muted/40 rounded-lg px-3 py-1.5 text-xs text-muted-foreground italic">
                    "{b.pickupNote}"
                  </div>
                )}

                {b.status === "PENDING" && (
                  <button
                    onClick={() => handleCancel(b.id)}
                    className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 bg-red-500/10 hover:bg-red-500/20 transition-colors"
                  >
                    <Ban size={13} /> Cancel Booking
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
