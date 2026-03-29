import { fetchApi } from "./api";

/* ── Types ─────────────────────────────────────────────────────────────────── */

export interface DashboardStats {
  rentalBookings: number;
  repairBookings: number;
  rideBookings: number;
  listedCars: number;
}

export interface RentalBooking {
  id: string;
  carId: string;
  carTitle: string;
  carBrand: string;
  carModel: string;
  renterUserId: string;
  renterName: string | null;
  ownerUserId: string;
  ownerName: string | null;
  startDate: string;
  endDate: string;
  totalDays: number;
  dailyRateSnapshot: string;
  totalAmountEstimate: string;
  pickupNote: string | null;
  rejectionReason: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED" | "COMPLETED";
  approvedAt: string | null;
  createdAt: string;
}

export interface RepairBooking {
  id: string;
  repairShopId: string;
  shopName: string | null;
  serviceId: string | null;
  serviceName: string | null;
  customerUserId: string;
  vehicleName: string;
  vehicleRegistrationNumber: string | null;
  requestedDate: string;
  requestedTime: string;
  customerProblemNote: string | null;
  estimatedPrice: string | null;
  status: string;
  rejectedAt: string | null;
  approvedAt: string | null;
  completedAt: string | null;
  createdAt: string;
}

export interface RideBookingUser {
  id: string;
  rideOfferId: string;
  offerTitle?: string;
  rideDate: string;
  seatCount: number;
  pickupArea: string;
  dropoffArea: string;
  listedPricePerSeatSnapshot: string;
  agreedTotalPrice: string | null;
  status: string;
  riderNote: string | null;
  createdAt: string;
}

export interface UserCar {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  transmission: string;
  fuelType: string;
  seatCount: number;
  locationArea: string;
  locationDistrict: string;
  dailyRate: string;
  isActive: boolean;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  imageUrl: string | null;
}

export interface UserRole {
  role: string;
}

/* ── API Functions ─────────────────────────────────────────────────────────── */

export const getDashboardStats = () =>
  fetchApi<DashboardStats>("/users/me/stats", { credentials: "include" });

export const getMyRentalBookings = () =>
  fetchApi<RentalBooking[]>("/rental-bookings/me", { credentials: "include" });

export const cancelRentalBooking = (bookingId: string) =>
  fetchApi<RentalBooking>(`/rental-bookings/${bookingId}/cancel`, {
    method: "PATCH",
    credentials: "include",
  });

export const getMyRepairBookings = () =>
  fetchApi<RepairBooking[]>("/repair-bookings/me", { credentials: "include" });

export const getMyProfile = () =>
  fetchApi<UserProfile>("/users/me", { credentials: "include" });

export const updateMyProfile = (input: Partial<UserProfile>) =>
  fetchApi<UserProfile>("/users/me", {
    method: "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

export const getMyRoles = () =>
  fetchApi<UserRole[]>("/users/me/roles", { credentials: "include" });

export const addMyRole = (role: string) =>
  fetchApi<UserRole>("/users/me/roles", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role }),
  });

export const getMyCars = () =>
  fetchApi<UserCar[]>("/cars/mine", { credentials: "include" });

export interface CreateCarInput {
  title: string;
  brand: string;
  model: string;
  year: number;
  transmission: "automatic" | "manual";
  fuelType: "petrol" | "diesel" | "electric" | "hybrid" | "cng";
  seatCount: number;
  locationDivision: string;
  locationDistrict: string;
  locationArea: string;
  dailyRate: number;
  description?: string;
}

export const createCar = (input: CreateCarInput) =>
  fetchApi<UserCar>("/cars", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

export const deleteCarListing = (carId: string) =>
  fetchApi<UserCar>(`/cars/${carId}`, {
    method: "DELETE",
    credentials: "include",
  });

export interface CreateRentalBookingInput {
  carId: string;
  startDate: string; // ISO date string YYYY-MM-DD
  endDate: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  pickupNote?: string;
}

export const createRentalBooking = (input: CreateRentalBookingInput) =>
  fetchApi<RentalBooking>("/rental-bookings", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

