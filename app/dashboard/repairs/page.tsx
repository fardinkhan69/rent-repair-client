"use client";

import { useEffect, useState, useCallback } from "react";
import { Wrench, Calendar, Clock, Store } from "lucide-react";
import { getMyRepairBookings, type RepairBooking } from "@/lib/dashboard-api";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const statusConfig: Record<string, { label: string; cls: string }> = {
  PENDING: { label: "Pending", cls: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
  APPROVED: { label: "Approved", cls: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  REJECTED: { label: "Rejected", cls: "bg-red-500/10 text-red-500 border-red-500/20" },
  CANCELLED: { label: "Cancelled", cls: "bg-gray-500/10 text-gray-500 border-gray-500/20" },
  IN_PROGRESS: { label: "In Progress", cls: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  READY_FOR_PICKUP: { label: "Ready", cls: "bg-teal-500/10 text-teal-600 border-teal-500/20" },
  COMPLETED: { label: "Completed", cls: "bg-gray-500/10 text-gray-500 border-gray-500/20" },
};

export default function RepairsPage() {
  const [bookings, setBookings] = useState<RepairBooking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    try { setBookings(await getMyRepairBookings()); } catch {} finally { setLoading(false); }
  }, []);
  useEffect(() => { fetch(); }, [fetch]);

  const fmtDate = (s: string) => new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Wrench size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">My Repairs</h1>
        </div>
        <p className="text-sm text-muted-foreground">{bookings.length} repair booking{bookings.length !== 1 ? "s" : ""}</p>
      </div>

      {loading ? (
        <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}</div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <Wrench size={48} className="text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-sm">No repair bookings yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => {
            const st = statusConfig[b.status] ?? { label: b.status, cls: "" };
            return (
              <div key={b.id} className="rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-semibold text-sm">{b.vehicleName}</h3>
                    {b.vehicleRegistrationNumber && (
                      <p className="text-xs text-muted-foreground mt-0.5">{b.vehicleRegistrationNumber}</p>
                    )}
                  </div>
                  <Badge variant="outline" className={`text-[10px] ${st.cls}`}>{st.label}</Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="space-y-0.5">
                    <p className="text-muted-foreground">Shop</p>
                    <p className="font-medium flex items-center gap-1">
                      <Store size={11} /> {b.shopName ?? "Unknown"}
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-muted-foreground">Service</p>
                    <p className="font-medium">{b.serviceName ?? "General"}</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-muted-foreground">Date</p>
                    <p className="font-medium flex items-center gap-1"><Calendar size={11} /> {fmtDate(b.requestedDate)}</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-muted-foreground">Time</p>
                    <p className="font-medium flex items-center gap-1"><Clock size={11} /> {b.requestedTime.slice(0, 5)}</p>
                  </div>
                </div>

                {b.estimatedPrice && (
                  <div className="mt-3 flex items-center gap-2 text-xs">
                    <span className="text-muted-foreground">Estimated cost:</span>
                    <span className="font-bold text-primary">৳{Number(b.estimatedPrice).toLocaleString()}</span>
                  </div>
                )}

                {b.customerProblemNote && (
                  <div className="mt-3 bg-muted/40 rounded-lg px-3 py-1.5 text-xs text-muted-foreground italic">
                    "{b.customerProblemNote}"
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
