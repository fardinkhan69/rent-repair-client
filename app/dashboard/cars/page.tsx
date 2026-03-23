"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { CarFront, Fuel, Settings2, Users, MapPin, PlusCircle } from "lucide-react";
import { getMyCars, type UserCar } from "@/lib/dashboard-api";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function MyCarsPage() {
  const [cars, setCars] = useState<UserCar[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try { setCars(await getMyCars()); } catch {} finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CarFront size={20} className="text-primary" />
            <h1 className="text-2xl font-bold tracking-tight font-display">My Cars</h1>
          </div>
          <p className="text-sm text-muted-foreground">{cars.length} car{cars.length !== 1 ? "s" : ""} listed</p>
        </div>
        <Link
          href="/rent-cars"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          <PlusCircle size={15} />
          List a Car
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-44 rounded-2xl" />)}
        </div>
      ) : cars.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <CarFront size={48} className="text-muted-foreground/30 mb-4" />
          <p className="text-sm text-muted-foreground">No cars listed yet</p>
          <Link href="/rent-cars" className="mt-4 text-sm text-primary hover:underline">List your first car →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cars.map((car) => (
            <div key={car.id} className="rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-sm">{car.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{car.brand} {car.model} · {car.year}</p>
                </div>
                <Badge variant="outline" className={`text-[10px] ${car.isActive ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-gray-500/10 text-gray-500 border-gray-500/20"}`}>
                  {car.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Settings2 size={12} /> <span>{car.transmission}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Fuel size={12} /> <span>{car.fuelType}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users size={12} /> <span>{car.seatCount} seats</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin size={12} /> <span>{car.locationArea}, {car.locationDistrict}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-border flex items-center justify-between">
                <span className="text-sm font-bold text-primary">
                  ৳{Number(car.dailyRate).toLocaleString()}
                  <span className="text-xs font-normal text-muted-foreground">/day</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
