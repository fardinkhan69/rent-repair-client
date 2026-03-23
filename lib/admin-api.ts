import { fetchApi } from "./api";

/* ── Types ─────────────────────────────────────────────────────────────────── */

export interface AdminStats {
  totalUsers: number;
  activeCars: number;
  pendingShops: number;
  totalRentalBookings: number;
  totalRepairBookings: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: string;
  roles: string[];
}

export interface AdminRepairShop {
  id: string;
  name: string;
  slug: string;
  email: string | null;
  phone: string;
  division: string;
  district: string;
  area: string;
  verificationStatus: string;
  verificationNote: string | null;
  isActive: boolean;
  ownerName: string | null;
  ownerEmail: string | null;
  createdAt: string;
}

export interface AdminCar {
  id: string;
  title: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  dailyRate: string;
  locationDivision: string;
  locationDistrict: string;
  isActive: boolean;
  ownerName: string | null;
  ownerEmail: string | null;
  createdAt: string;
}

export interface AdminRentalBooking {
  id: string;
  carTitle: string | null;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalAmountEstimate: string;
  status: string;
  createdAt: string;
  renterName: string | null;
  renterEmail: string | null;
  ownerName: string | null;
  ownerEmail: string | null;
}

export interface AdminRepairBooking {
  id: string;
  vehicleName: string;
  requestedDate: string;
  estimatedPrice: string | null;
  status: string;
  createdAt: string;
  customerName: string | null;
  customerEmail: string | null;
  shopName: string | null;
}

/* ── Fetchers ──────────────────────────────────────────────────────────────── */

export const getAdminStats = () =>
  fetchApi<AdminStats>("/admin/stats", { credentials: "include" });

export const getAdminUsers = () =>
  fetchApi<AdminUser[]>("/admin/users", { credentials: "include" });

export const getAdminRepairShops = () =>
  fetchApi<AdminRepairShop[]>("/admin/repair-shops", { credentials: "include" });

export const getPendingRepairShops = () =>
  fetchApi<AdminRepairShop[]>("/admin/repair-shops/pending", { credentials: "include" });

export const verifyRepairShop = (shopId: string) =>
  fetchApi<{ shopId: string }>(`/admin/repair-shops/${shopId}/verify`, {
    method: "PATCH",
    credentials: "include",
  });

export const rejectRepairShop = (shopId: string) =>
  fetchApi<{ shopId: string }>(`/admin/repair-shops/${shopId}/reject`, {
    method: "PATCH",
    credentials: "include",
  });

export const getAdminCars = () =>
  fetchApi<AdminCar[]>("/admin/cars", { credentials: "include" });

export const suspendCarListing = (carId: string) =>
  fetchApi<{ carId: string }>(`/admin/cars/${carId}/suspend`, {
    method: "PATCH",
    credentials: "include",
  });

export const suspendUser = (userId: string) =>
  fetchApi<{ userId: string }>(`/admin/users/${userId}/suspend`, {
    method: "PATCH",
    credentials: "include",
  });

export const getAdminRentalBookings = () =>
  fetchApi<AdminRentalBooking[]>("/admin/bookings/rentals", { credentials: "include" });

export const getAdminRepairBookings = () =>
  fetchApi<AdminRepairBooking[]>("/admin/bookings/repairs", { credentials: "include" });
