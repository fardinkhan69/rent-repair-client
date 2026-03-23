"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Users,
  Banknote,
  CheckCircle2,
  XCircle,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import {
  getRideOffer,
  getOfferBookings,
  confirmRideBooking,
  rejectRideBooking,
  type RideOffer,
  type RideBooking,
} from "@/lib/ride-offer-api";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

const bookingStatusConfig: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  CONFIRMED: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  REJECTED: "bg-red-500/10 text-red-500 border-red-500/20",
  CANCELLED: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  NEGOTIATING: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  COMPLETED: "bg-teal-500/10 text-teal-600 border-teal-500/20",
};

function BookingCard({
  booking,
  offerId,
  onConfirm,
  onReject,
}: {
  booking: RideBooking;
  offerId: string;
  onConfirm: (id: string) => void;
  onReject: (id: string) => void;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold">
            {booking.riderName ?? "Anonymous Rider"}
          </p>
          <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
            {booking.riderEmail && (
              <span className="flex items-center gap-1">
                <Mail size={11} /> {booking.riderEmail}
              </span>
            )}
            {booking.riderPhone && (
              <span className="flex items-center gap-1">
                <Phone size={11} /> {booking.riderPhone}
              </span>
            )}
          </div>
        </div>
        <Badge
          variant="outline"
          className={`text-[10px] ${bookingStatusConfig[booking.status] ?? ""}`}
        >
          {booking.status}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="space-y-1">
          <p className="text-muted-foreground font-medium">Seats Requested</p>
          <p className="font-semibold flex items-center gap-1">
            <Users size={12} /> {booking.seatCount}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-muted-foreground font-medium">Price Offered</p>
          <p className="font-semibold flex items-center gap-1">
            <Banknote size={12} />
            {booking.riderInitialOfferTotal
              ? `৳${Number(booking.riderInitialOfferTotal).toLocaleString()}`
              : `৳${(Number(booking.listedPricePerSeatSnapshot) * booking.seatCount).toLocaleString()} (listed)`}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-muted-foreground font-medium">Pickup</p>
          <p className="font-medium flex items-center gap-1">
            <MapPin size={11} className="text-emerald-500" /> {booking.pickupArea}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-muted-foreground font-medium">Drop-off</p>
          <p className="font-medium flex items-center gap-1">
            <MapPin size={11} className="text-primary" /> {booking.dropoffArea}
          </p>
        </div>
      </div>

      {booking.riderNote && (
        <div className="bg-muted/40 rounded-lg px-3 py-2 text-xs text-muted-foreground italic">
          "{booking.riderNote}"
        </div>
      )}

      {booking.status === "PENDING" && (
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => onConfirm(booking.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-600 text-xs font-semibold hover:bg-emerald-500/20 transition-colors"
          >
            <CheckCircle2 size={14} /> Confirm
          </button>
          <button
            onClick={() => onReject(booking.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-500/10 text-red-500 text-xs font-semibold hover:bg-red-500/20 transition-colors"
          >
            <XCircle size={14} /> Reject
          </button>
        </div>
      )}
    </div>
  );
}

export default function RideDetailPage() {
  const { offerId } = useParams<{ offerId: string }>();
  const router = useRouter();
  const [offer, setOffer] = useState<RideOffer | null>(null);
  const [bookings, setBookings] = useState<RideBooking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    try {
      const [o, b] = await Promise.all([
        getRideOffer(offerId),
        getOfferBookings(offerId),
      ]);
      setOffer(o);
      setBookings(b);
    } catch {
      // error inline
    } finally {
      setLoading(false);
    }
  }, [offerId]);

  useEffect(() => { fetch(); }, [fetch]);

  const handleConfirm = async (bookingId: string) => {
    await confirmRideBooking(offerId, bookingId);
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "CONFIRMED" } : b))
    );
  };

  const handleReject = async (bookingId: string) => {
    await rejectRideBooking(offerId, bookingId);
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "REJECTED" } : b))
    );
  };

  if (loading) {
    return (
      <div className="space-y-4 max-w-2xl">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-32 rounded-2xl" />
        <Skeleton className="h-32 rounded-2xl" />
      </div>
    );
  }

  if (!offer) return <p className="text-sm text-muted-foreground">Ride offer not found.</p>;

  const date = new Date(offer.rideDate).toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="space-y-6 max-w-2xl">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft size={16} /> Back to My Rides
      </button>

      {/* Offer Summary */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
        <div className="flex items-start justify-between">
          <h1 className="text-lg font-bold font-display">{offer.title}</h1>
          <Badge
            variant="outline"
            className={
              offer.status === "OPEN"
                ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                : "bg-gray-500/10 text-gray-500 border-gray-500/20"
            }
          >
            {offer.status}
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock size={13} />
          <span>{date} at {offer.departureTime.slice(0, 5)}</span>
        </div>

        {/* Route visualization */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <div>
              <span className="font-medium">{offer.originArea}</span>
              <span className="text-muted-foreground text-xs"> · {offer.originDistrict}, {offer.originDivision}</span>
            </div>
          </div>
          <div className="ml-1 border-l-2 border-dashed border-muted-foreground/20 h-4" />
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
            <div>
              <span className="font-medium">{offer.destinationArea}</span>
              <span className="text-muted-foreground text-xs"> · {offer.destinationDistrict}, {offer.destinationDivision}</span>
            </div>
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-3 gap-4 text-center text-xs">
          <div>
            <p className="text-muted-foreground mb-1">Seats</p>
            <p className="font-bold text-base">{offer.availableSeats}</p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Per Seat</p>
            <p className="font-bold text-base text-primary">৳{Number(offer.basePricePerSeat).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Negotiate</p>
            <p className="font-bold text-base">{offer.negotiationAllowed ? "Yes" : "No"}</p>
          </div>
        </div>

        {offer.note && (
          <div className="bg-muted/40 rounded-lg px-3 py-2 text-xs text-muted-foreground italic">
            {offer.note}
          </div>
        )}
      </div>

      {/* Bookings */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Bookings ({bookings.length})
        </h2>
        {bookings.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No bookings yet for this ride
          </div>
        ) : (
          bookings.map((b) => (
            <BookingCard
              key={b.id}
              booking={b}
              offerId={offerId}
              onConfirm={handleConfirm}
              onReject={handleReject}
            />
          ))
        )}
      </div>
    </div>
  );
}
