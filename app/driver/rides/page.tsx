"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Car,
  PlusCircle,
  MapPin,
  Clock,
  ArrowRight,
  Users,
  Ban,
  MoreHorizontal,
  Eye,
} from "lucide-react";
import { getMyRideOffers, cancelRideOffer, type RideOffer } from "@/lib/ride-offer-api";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusConfig: Record<string, { label: string; class: string }> = {
  OPEN: { label: "Open", class: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  FULL: { label: "Full", class: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  CANCELLED: { label: "Cancelled", class: "bg-red-500/10 text-red-500 border-red-500/20" },
  COMPLETED: { label: "Completed", class: "bg-gray-500/10 text-gray-500 border-gray-500/20" },
};

function RideCard({ offer, onCancel }: { offer: RideOffer; onCancel: (id: string) => void }) {
  const status = statusConfig[offer.status] ?? { label: offer.status, class: "" };
  const date = new Date(offer.rideDate).toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric",
  });

  return (
    <div className="rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm truncate">{offer.title}</h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
            <Clock size={12} />
            <span>{date} — {offer.departureTime.slice(0, 5)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="outline" className={`text-[10px] ${status.class}`}>
            {status.label}
          </Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                <MoreHorizontal size={15} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/driver/rides/${offer.id}`} className="gap-2">
                  <Eye size={14} /> View Details & Bookings
                </Link>
              </DropdownMenuItem>
              {offer.status === "OPEN" && (
                <DropdownMenuItem
                  onClick={() => onCancel(offer.id)}
                  className="text-destructive focus:text-destructive gap-2"
                >
                  <Ban size={14} /> Cancel Ride
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Route */}
      <div className="flex items-center gap-2 text-xs mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="truncate font-medium text-foreground">
              {offer.originArea}, {offer.originDistrict}
            </span>
          </div>
          <div className="ml-[11px] border-l border-dashed border-muted-foreground/30 h-3 my-0.5" />
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            <span className="truncate font-medium text-foreground">
              {offer.destinationArea}, {offer.destinationDistrict}
            </span>
          </div>
        </div>
        <ArrowRight size={14} className="text-muted-foreground shrink-0" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users size={13} />
          <span>{offer.availableSeats} seats</span>
        </div>
        <span className="text-sm font-bold text-primary">
          ৳{Number(offer.basePricePerSeat).toLocaleString()}
          <span className="text-xs font-normal text-muted-foreground">/seat</span>
        </span>
      </div>
    </div>
  );
}

export default function DriverRidesPage() {
  const [offers, setOffers] = useState<RideOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "OPEN" | "CANCELLED" | "COMPLETED">("all");

  const fetchOffers = useCallback(async () => {
    try {
      const data = await getMyRideOffers();
      setOffers(data);
    } catch {
      // error handled inline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchOffers(); }, [fetchOffers]);

  const handleCancel = async (offerId: string) => {
    try {
      await cancelRideOffer(offerId);
      setOffers((prev) =>
        prev.map((o) => (o.id === offerId ? { ...o, status: "CANCELLED" } : o))
      );
    } catch {
      // handle error
    }
  };

  const filtered = filter === "all"
    ? offers
    : offers.filter((o) => o.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Car size={20} className="text-primary" />
            <h1 className="text-2xl font-bold tracking-tight font-display">My Rides</h1>
          </div>
          <p className="text-sm text-muted-foreground">{offers.length} ride{offers.length !== 1 ? "s" : ""} listed</p>
        </div>
        <Link
          href="/driver/rides/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          <PlusCircle size={15} />
          List a Ride
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex rounded-xl border border-border overflow-hidden bg-muted/20 w-fit text-xs">
        {(["all", "OPEN", "CANCELLED", "COMPLETED"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 font-medium capitalize transition-colors ${
              filter === f
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {f === "all" ? "All" : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-2xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Car size={48} className="text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-sm">No rides found</p>
          <Link href="/driver/rides/new" className="mt-4 text-sm text-primary hover:underline">
            List your first ride →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((offer) => (
            <RideCard key={offer.id} offer={offer} onCancel={handleCancel} />
          ))}
        </div>
      )}
    </div>
  );
}
