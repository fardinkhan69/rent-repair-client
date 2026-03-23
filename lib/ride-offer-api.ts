import { fetchApi } from "./api";

/* ── Types ─────────────────────────────────────────────────────────────────── */

export interface DriverStats {
  totalOffers: number;
  totalBookings: number;
  pendingBookings: number;
  upcomingRides: number;
}

export interface RideOffer {
  id: string;
  title: string;
  rideDate: string;
  departureTime: string;
  originDivision: string;
  originDistrict: string;
  originArea: string;
  originAddress: string;
  destinationDivision: string;
  destinationDistrict: string;
  destinationArea: string;
  destinationAddress: string;
  availableSeats: number;
  basePricePerSeat: string;
  negotiationAllowed: boolean;
  note: string | null;
  status: "OPEN" | "FULL" | "CANCELLED" | "COMPLETED";
  driverName?: string;
  createdAt: string;
}

export interface RideBooking {
  id: string;
  rideOfferId: string;
  offerTitle?: string;
  rideDate: string;
  seatCount: number;
  pickupArea: string;
  pickupAddress?: string;
  dropoffArea: string;
  dropoffAddress?: string;
  listedPricePerSeatSnapshot: string;
  riderInitialOfferTotal: string | null;
  agreedTotalPrice: string | null;
  status: string;
  riderNote: string | null;
  rejectionReason?: string | null;
  createdAt: string;
  riderName: string | null;
  riderEmail: string | null;
  riderPhone?: string | null;
}

export interface CreateRideOfferInput {
  title: string;
  rideDate: string;
  departureTime: string;
  originDivision: string;
  originDistrict: string;
  originArea: string;
  originAddress: string;
  destinationDivision: string;
  destinationDistrict: string;
  destinationArea: string;
  destinationAddress: string;
  availableSeats: number;
  basePricePerSeat: number;
  negotiationAllowed: boolean;
  note?: string;
}

/* ── API Functions ─────────────────────────────────────────────────────────── */

export const getDriverStats = () =>
  fetchApi<DriverStats>("/ride-offers/my/stats", { credentials: "include" });

export const getMyRideOffers = () =>
  fetchApi<RideOffer[]>("/ride-offers/my", { credentials: "include" });

export const getAllMyBookings = () =>
  fetchApi<RideBooking[]>("/ride-offers/my/bookings", { credentials: "include" });

export const getRideOffer = (offerId: string) =>
  fetchApi<RideOffer>(`/ride-offers/${offerId}`, { credentials: "include" });

export const getOfferBookings = (offerId: string) =>
  fetchApi<RideBooking[]>(`/ride-offers/${offerId}/bookings`, {
    credentials: "include",
  });

export const createRideOffer = (input: CreateRideOfferInput) =>
  fetchApi<RideOffer>("/ride-offers", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

export const cancelRideOffer = (offerId: string) =>
  fetchApi<RideOffer>(`/ride-offers/${offerId}`, {
    method: "DELETE",
    credentials: "include",
  });

export const confirmRideBooking = (offerId: string, bookingId: string) =>
  fetchApi<RideBooking>(`/ride-offers/${offerId}/bookings/${bookingId}/confirm`, {
    method: "PATCH",
    credentials: "include",
  });

export const rejectRideBooking = (offerId: string, bookingId: string, reason?: string) =>
  fetchApi<RideBooking>(`/ride-offers/${offerId}/bookings/${bookingId}/reject`, {
    method: "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reason }),
  });
