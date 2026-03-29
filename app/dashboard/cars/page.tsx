"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  CarFront,
  Fuel,
  Settings2,
  Users,
  MapPin,
  PlusCircle,
  ShieldCheck,
  Trash2,
  Loader2,
} from "lucide-react";
import {
  getMyCars,
  getMyRoles,
  deleteCarListing,
  type UserCar,
  type UserRole,
} from "@/lib/dashboard-api";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function MyCarsPage() {
  const [cars, setCars] = useState<UserCar[]>([]);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const isCarOwner = roles.some((r) => r.role === "CAR_OWNER");

  const load = useCallback(async () => {
    try {
      const [c, r] = await Promise.all([getMyCars(), getMyRoles()]);
      setCars(c);
      setRoles(r);
    } catch {} finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (carId: string) => {
    if (!confirm("Deactivate this listing? You can re-activate it later from the admin panel.")) return;
    setDeletingId(carId);
    try {
      await deleteCarListing(carId);
      setCars((prev) => prev.filter((c) => c.id !== carId));
    } catch {
      alert("Failed to deactivate listing. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CarFront size={20} className="text-primary" />
            <h1 className="text-2xl font-bold tracking-tight font-display">My Cars</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            {loading ? "Loading…" : `${cars.length} car${cars.length !== 1 ? "s" : ""} listed`}
          </p>
        </div>
        <Link
          href="/dashboard/cars/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          <PlusCircle size={15} />
          List a Car
        </Link>
      </div>

      {/* Role awareness banner */}
      {!loading && !isCarOwner && (
        <div className="flex items-start gap-4 rounded-2xl border border-amber-500/30 bg-amber-500/8 p-4">
          <ShieldCheck size={20} className="text-amber-500 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground">You&apos;re not a Car Owner yet</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              When you list your first car, you&apos;ll automatically be registered as a Car Owner.
              You can also enable this role manually in{" "}
              <Link href="/dashboard/settings" className="text-primary hover:underline">
                Settings → Roles
              </Link>.
            </p>
          </div>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-2xl" />
          ))}
        </div>
      ) : cars.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center rounded-2xl border border-dashed border-border">
          <CarFront size={48} className="text-muted-foreground/20 mb-4" />
          <p className="text-sm font-medium text-muted-foreground">No cars listed yet</p>
          <p className="text-xs text-muted-foreground/70 mt-1 mb-5 max-w-xs">
            List your car and start earning by renting it out to other users.
          </p>
          <Link
            href="/dashboard/cars/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            <PlusCircle size={14} /> List Your First Car
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cars.map((car) => (
            <div
              key={car.id}
              className="rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm truncate">{car.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {car.brand} {car.model} · {car.year}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-[10px] shrink-0 ${
                    car.isActive
                      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                      : "bg-gray-500/10 text-gray-500 border-gray-500/20"
                  }`}
                >
                  {car.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Settings2 size={12} />
                  <span className="capitalize">{car.transmission}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Fuel size={12} />
                  <span className="capitalize">{car.fuelType}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users size={12} />
                  <span>{car.seatCount} seats</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin size={12} />
                  <span className="truncate">
                    {car.locationArea}, {car.locationDistrict}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-border flex items-center justify-between">
                <span className="text-sm font-bold text-primary">
                  ৳{Number(car.dailyRate).toLocaleString()}
                  <span className="text-xs font-normal text-muted-foreground">/day</span>
                </span>
                <button
                  onClick={() => handleDelete(car.id)}
                  disabled={deletingId === car.id}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50"
                >
                  {deletingId === car.id ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <Trash2 size={13} />
                  )}
                  Deactivate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
