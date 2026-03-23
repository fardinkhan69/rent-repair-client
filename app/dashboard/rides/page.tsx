"use client";

import { useEffect, useState, useCallback } from "react";
import { Navigation2, Clock, Users, ArrowRight, Banknote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchApi } from "@/lib/api";

interface RBK {
  id: string;
  rideOfferId: string;
  offerTitle: string | null;
  rideDate: string;
  seatCount: number;
  pickupArea: string;
  dropoffArea: string;
  listedPricePerSeatSnapshot: string;
  agreedTotalPrice: string | null;
  riderInitialOfferTotal: string | null;
  status: string;
  riderNote: string | null;
  createdAt: string;
}

const statusCfg: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  CONFIRMED: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  REJECTED: "bg-red-500/10 text-red-500 border-red-500/20",
  CANCELLED: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  COMPLETED: "bg-teal-500/10 text-teal-600 border-teal-500/20",
};

export default function MyRidesPage() {
  const [bookings, setBookings] = useState<RBK[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      // Fetch ride bookings made by the current user as a rider
      const data = await fetchApi<RBK[]>("/ride-offers/my/bookings", { credentials: "include" });
      setBookings(data);
    } catch {
      // user may not have a DRIVER role – this endpoint lists bookings they made as a rider
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const fmtDate = (s: string) =>
    new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Navigation2 size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">My Rides</h1>
        </div>
        <p className="text-sm text-muted-foreground">Rides you've booked as a passenger</p>
      </div>

      {loading ? (
        <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}</div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <Navigation2 size={48} className="text-muted-foreground/30 mb-4" />
          <p className="text-sm text-muted-foreground">No ride bookings yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  {b.offerTitle && <h3 className="font-semibold text-sm">{b.offerTitle}</h3>}
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground flex-wrap">
                    <span className="flex items-center gap-1"><Clock size={11} /> {fmtDate(b.rideDate)}</span>
                    <span className="flex items-center gap-1"><Users size={11} /> {b.seatCount} seat{b.seatCount !== 1 ? "s" : ""}</span>
                    <span className="flex items-center gap-1">
                      <Banknote size={11} />
                      {b.agreedTotalPrice
                        ? `৳${Number(b.agreedTotalPrice).toLocaleString()}`
                        : `৳${(Number(b.listedPricePerSeatSnapshot) * b.seatCount).toLocaleString()}`}
                    </span>
                  </div>
                </div>
                <Badge variant="outline" className={`text-[10px] ${statusCfg[b.status] ?? ""}`}>
                  {b.status}
                </Badge>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{b.pickupArea}</span>
                <ArrowRight size={11} />
                <span className="font-medium text-foreground">{b.dropoffArea}</span>
              </div>

              {b.riderNote && (
                <div className="mt-3 bg-muted/40 rounded-lg px-3 py-1.5 text-xs text-muted-foreground italic">
                  "{b.riderNote}"
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
