"use client";

import { useState, useEffect, useTransition, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  CheckCircle2,
  Loader2,
  CircleAlert,
  Car,
  Clock,
  Tag,
  ChevronRight,
  StickyNote,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchApi } from "@/lib/api";
import { createRentalBooking } from "@/lib/dashboard-api";
import { useAuthSession } from "@/hooks/use-auth-session";

/* ── Types ─────────────────────────────────────────────── */

interface CarDetail {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  locationDivision: string;
  locationDistrict: string;
  locationArea: string;
  dailyRate: string;
  imageUrls: string[];
  isActive: boolean;
  transmission: string;
  fuelType: string;
  seatCount: number;
}

interface LatLng {
  lat: number;
  lng: number;
}

interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

/* ── Helpers ─────────────────────────────────────────────── */

function toISODate(d: Date) {
  return d.toISOString().split("T")[0];
}

function todayISO() {
  return toISODate(new Date());
}

function addDays(iso: string, n: number) {
  const d = new Date(iso);
  d.setDate(d.getDate() + n);
  return toISODate(d);
}

function diffDays(from: string, to: string) {
  const a = new Date(from).getTime();
  const b = new Date(to).getTime();
  return Math.max(0, Math.round((b - a) / 86_400_000));
}

/* ── Haversine distance (km) ─────────────────────────── */

function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371; // Earth radius in km
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLon * sinLon;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

const DELIVERY_RATE_PER_KM = 50; // ৳50/km

/* ── OSM Nominatim Bangladesh search ─────────────────── */

async function searchPlaces(query: string): Promise<NominatimResult[]> {
  if (query.trim().length < 3) return [];
  const params = new URLSearchParams({
    q: query,
    format: "json",
    countrycodes: "bd",
    addressdetails: "1",
    limit: "6",
  });
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?${params}`,
    { headers: { "User-Agent": "GariRentNRepair/1.0" } }
  );
  if (!res.ok) return [];
  return res.json();
}

/* ── Geocode a text query (for car's listed location) ── */

async function geocodeLocation(text: string): Promise<LatLng | null> {
  const results = await searchPlaces(text);
  if (results.length === 0) return null;
  return { lat: parseFloat(results[0].lat), lng: parseFloat(results[0].lon) };
}

/* ── Places autocomplete component ───────────────────── */

function PlacesAutocomplete({
  value,
  onChange,
  onSelect,
  placeholder,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  onSelect: (name: string, coords: LatLng) => void;
  placeholder: string;
  className?: string;
}) {
  const [results, setResults] = useState<NominatimResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  const containerRef = useRef<HTMLDivElement>(null);

  const search = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (q.trim().length < 3) {
      setResults([]);
      setOpen(false);
      return;
    }
    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      const data = await searchPlaces(q);
      setResults(data);
      setOpen(data.length > 0);
      setLoading(false);
    }, 400);
  }, []);

  // Click outside to close
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <MapPin
        size={15}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground z-10"
      />
      <input
        type="text"
        className={className}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          search(e.target.value);
        }}
        onFocus={() => {
          if (results.length > 0) setOpen(true);
        }}
      />
      {loading && (
        <Loader2
          size={14}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 animate-spin text-muted-foreground"
        />
      )}
      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-1.5 z-50 max-h-60 overflow-auto rounded-xl border border-border/60 bg-card shadow-xl shadow-black/10 dark:shadow-black/30 backdrop-blur-xl"
          >
            {results.map((r) => {
              // Shorten display name for readability
              const parts = r.display_name.split(",").map((s) => s.trim());
              const short = parts.slice(0, 3).join(", ");
              return (
                <li key={r.place_id}>
                  <button
                    type="button"
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-primary/5 transition-colors flex items-start gap-2.5 border-b border-border/30 last:border-0"
                    onClick={() => {
                      const coords: LatLng = {
                        lat: parseFloat(r.lat),
                        lng: parseFloat(r.lon),
                      };
                      onSelect(short, coords);
                      onChange(short);
                      setOpen(false);
                    }}
                  >
                    <MapPin
                      size={13}
                      className="text-primary mt-0.5 shrink-0"
                    />
                    <span className="text-foreground leading-5">{short}</span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Compact car summary card ─────────────────────────── */

function CarSummaryCard({ car }: { car: CarDetail }) {
  return (
    <div className="flex gap-4 items-center bg-secondary/40 border border-border/40 rounded-2xl p-4">
      <div className="relative w-24 h-20 rounded-xl overflow-hidden shrink-0 bg-secondary/60">
        {car.imageUrls[0] ? (
          <Image
            src={car.imageUrls[0]}
            alt={car.title}
            fill
            sizes="96px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Car size={28} className="text-muted-foreground/40" strokeWidth={1.5} />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <Badge className="bg-primary/10 text-primary border-0 text-[10px] font-semibold">
            {car.year}
          </Badge>
          {car.isActive && (
            <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0 text-[10px] font-semibold">
              Available
            </Badge>
          )}
        </div>
        <h2 className="font-bold text-foreground text-sm md:text-base truncate font-display">
          {car.title}
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          {car.brand} · {car.model} · {car.transmission} · {car.fuelType}
        </p>
        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
          <MapPin size={11} className="text-primary shrink-0" />
          <span>{car.locationArea}, {car.locationDistrict}</span>
        </div>
      </div>
      <div className="text-right shrink-0">
        <div className="text-xl font-bold text-primary font-display">
          ৳{Number(car.dailyRate).toLocaleString()}
        </div>
        <div className="text-xs text-muted-foreground">/day</div>
      </div>
    </div>
  );
}

/* ── Estimation panel ─────────────────────────────────── */

function EstimationPanel({
  days,
  dailyRate,
  pickupDistanceKm,
  dropoffDistanceKm,
}: {
  days: number;
  dailyRate: string;
  pickupDistanceKm: number | null;
  dropoffDistanceKm: number | null;
}) {
  const rate = Number(dailyRate);
  const subtotal = rate * days;
  const serviceFee = Math.round(subtotal * 0.05);

  // Delivery fees
  const pickupFee = pickupDistanceKm !== null ? Math.round(pickupDistanceKm * DELIVERY_RATE_PER_KM) : 0;
  const dropoffFee = dropoffDistanceKm !== null ? Math.round(dropoffDistanceKm * DELIVERY_RATE_PER_KM) : 0;
  const totalDeliveryFee = pickupFee + dropoffFee;

  const total = subtotal + serviceFee + totalDeliveryFee;

  if (days === 0) {
    return (
      <div className="bg-secondary/30 border border-border/40 rounded-2xl p-5 text-center">
        <Clock size={28} className="mx-auto text-muted-foreground/40 mb-2" strokeWidth={1.5} />
        <p className="text-sm text-muted-foreground">Select your dates to see the price estimate</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border/50 rounded-2xl p-5 space-y-3 shadow-sm shadow-black/4 dark:shadow-none">
      <div className="flex items-center gap-2 mb-1">
        <Tag size={14} className="text-primary" />
        <span className="text-sm font-semibold text-foreground">Price Estimation</span>
      </div>

      <div className="space-y-2 text-sm">
        {/* Base rental */}
        <div className="flex justify-between text-muted-foreground">
          <span>৳{rate.toLocaleString()} × {days} day{days !== 1 ? "s" : ""}</span>
          <span className="font-medium text-foreground">৳{subtotal.toLocaleString()}</span>
        </div>

        {/* Platform fee */}
        <div className="flex justify-between text-muted-foreground">
          <span>Platform service fee (~5%)</span>
          <span className="font-medium text-foreground">৳{serviceFee.toLocaleString()}</span>
        </div>

        {/* Pickup delivery */}
        {pickupDistanceKm !== null && (
          <div className="flex justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Navigation size={11} className="text-primary" />
              Pickup delivery ({pickupDistanceKm.toFixed(1)} km × ৳{DELIVERY_RATE_PER_KM})
            </span>
            <span className="font-medium text-foreground">৳{pickupFee.toLocaleString()}</span>
          </div>
        )}

        {/* Dropoff delivery */}
        {dropoffDistanceKm !== null && (
          <div className="flex justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Navigation size={11} className="text-primary" />
              Drop-off delivery ({dropoffDistanceKm.toFixed(1)} km × ৳{DELIVERY_RATE_PER_KM})
            </span>
            <span className="font-medium text-foreground">৳{dropoffFee.toLocaleString()}</span>
          </div>
        )}

        <div className="h-px bg-border/50" />
        <div className="flex justify-between font-bold text-base">
          <span className="text-foreground">Estimated Total</span>
          <span className="text-primary">৳{total.toLocaleString()}</span>
        </div>
      </div>

      {/* Distance info badge */}
      {(pickupDistanceKm !== null || dropoffDistanceKm !== null) && (
        <div className="flex items-start gap-2 bg-primary/5 border border-primary/15 rounded-xl px-3 py-2">
          <Navigation size={13} className="text-primary mt-0.5 shrink-0" />
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Delivery fee calculated at <strong className="text-foreground">৳{DELIVERY_RATE_PER_KM}/km</strong> based
            on the distance between the car&apos;s listed location and your selected locations.
          </p>
        </div>
      )}

      <div className="flex items-start gap-2 mt-2 bg-amber-500/8 border border-amber-500/20 rounded-xl px-3 py-2.5">
        <CircleAlert size={14} className="text-amber-500 mt-0.5 shrink-0" />
        <p className="text-[11px] text-amber-600 dark:text-amber-400 leading-relaxed">
          This is an estimate only. Final price is confirmed after the owner approves your request.
        </p>
      </div>
    </div>
  );
}

/* ── Input styling ─────────────────────────────────────── */

const inputCls =
  "flex w-full rounded-xl border border-border/70 bg-background/60 px-4 py-2.5 text-sm text-foreground shadow-sm shadow-black/10 outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20 h-11";

/* ── Section label ─────────────────────────────────────── */

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-foreground mb-1.5">
      {children}
    </label>
  );
}

/* ── Main component ────────────────────────────────────── */

export default function CarBookingForm({ carId }: { carId: string }) {
  const router = useRouter();
  const { user, isAuthenticated, isPending: authPending } = useAuthSession();

  const [car, setCar] = useState<CarDetail | null>(null);
  const [loadingCar, setLoadingCar] = useState(true);
  const [carError, setCarError] = useState<string | null>(null);

  const today = todayISO();
  const [fromDate, setFromDate] = useState(today);
  const [toDate, setToDate] = useState(addDays(today, 1));
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [pickupCoords, setPickupCoords] = useState<LatLng | null>(null);
  const [dropoffCoords, setDropoffCoords] = useState<LatLng | null>(null);
  const [carCoords, setCarCoords] = useState<LatLng | null>(null);
  const [pickupNote, setPickupNote] = useState("");

  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  /* Fetch car details */
  useEffect(() => {
    fetchApi<CarDetail>(`/cars/${carId}`)
      .then((data) => {
        setCar(data);
        // Geocode car's listed location for distance calculation
        const carLocStr = `${data.locationArea}, ${data.locationDistrict}, ${data.locationDivision}, Bangladesh`;
        geocodeLocation(carLocStr).then((coords) => {
          if (coords) setCarCoords(coords);
        });
      })
      .catch((e) => setCarError(e instanceof Error ? e.message : "Car not found"))
      .finally(() => setLoadingCar(false));
  }, [carId]);

  /* Auth guard */
  useEffect(() => {
    if (!authPending && !isAuthenticated) {
      router.replace(`/sign-in?callbackUrl=/rent-cars/${carId}/book`);
    }
  }, [authPending, isAuthenticated, carId, router]);

  const days = diffDays(fromDate, toDate);

  // Distance calculations
  const pickupDistanceKm =
    carCoords && pickupCoords ? haversineKm(carCoords, pickupCoords) : null;
  const dropoffDistanceKm =
    carCoords && dropoffCoords ? haversineKm(carCoords, dropoffCoords) : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (days < 1) {
      setError("End date must be after start date.");
      return;
    }

    startTransition(async () => {
      try {
        await createRentalBooking({
          carId,
          startDate: fromDate,
          endDate: toDate,
          pickupLocation: pickupLocation.trim() || undefined,
          dropoffLocation: dropoffLocation.trim() || undefined,
          pickupNote: pickupNote.trim() || undefined,
        });
        setSubmitted(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to submit booking.");
      }
    });
  };

  /* Loading / error states */
  if (authPending || loadingCar) {
    return (
      <section className="py-8 lg:py-12 min-h-[60vh] flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-primary" />
      </section>
    );
  }

  if (carError || !car) {
    return (
      <section className="py-8 lg:py-12 min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">{carError ?? "Car not found"}</p>
          <Button variant="outline" render={<Link href="/rent-cars" />}>
            Back to listings
          </Button>
        </div>
      </section>
    );
  }

  /* Success state */
  if (submitted) {
    return (
      <section className="py-12 lg:py-20 min-h-[60vh]">
        <div className="container mx-auto px-5 md:px-8 max-w-lg text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={40} className="text-emerald-500" strokeWidth={1.5} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h1 className="text-2xl font-bold font-display mb-3">Booking Request Sent!</h1>
            <p className="text-sm text-muted-foreground leading-relaxed mb-2">
              Your rental request for <strong>{car.title}</strong> has been submitted.
              The owner will review it and confirm your booking.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              You can track the status in your{" "}
              <Link href="/dashboard" className="text-primary hover:underline">
                Dashboard
              </Link>
              .
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button className="rounded-xl bg-primary hover:bg-primary/90" render={<Link href="/dashboard" />}>
                Go to Dashboard
              </Button>
              <Button variant="outline" className="rounded-xl" render={<Link href="/rent-cars" />}>
                Browse More Cars
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 lg:py-12 bg-background min-h-[60vh]">
      <div className="container mx-auto px-5 md:px-8 max-w-5xl">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link
            href={`/rent-cars/${carId}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={15} />
            Back to car details
          </Link>
        </motion.div>

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Rental Request
          </p>
          <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">
            Complete Your Booking
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Fill in the details below to submit a rental request.
            {user?.name && (
              <span className="text-foreground"> Booking as <strong>{user.name}</strong>.</span>
            )}
          </p>
        </motion.div>

        {/* Car summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="mb-8"
        >
          <CarSummaryCard car={car} />
        </motion.div>

        {/* Two-column layout */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start"
        >
          {/* ── Booking form ── */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Dates section */}
            <div className="bg-card border border-border/50 rounded-2xl p-5 shadow-sm shadow-black/4 dark:shadow-none space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <Calendar size={14} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">Rental Period</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>From Date</Label>
                  <input
                    type="date"
                    className={inputCls}
                    value={fromDate}
                    min={today}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      if (e.target.value >= toDate) {
                        setToDate(addDays(e.target.value, 1));
                      }
                    }}
                    required
                  />
                </div>
                <div>
                  <Label>To Date</Label>
                  <input
                    type="date"
                    className={inputCls}
                    value={toDate}
                    min={addDays(fromDate, 1)}
                    onChange={(e) => setToDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              {days > 0 && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground px-1">
                  <Clock size={11} className="text-primary" />
                  <span>
                    {days} day{days !== 1 ? "s" : ""} rental
                    {" · "}
                    {new Date(fromDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    {" "}–{" "}
                    {new Date(toDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>
              )}
            </div>

            {/* Location section */}
            <div className="bg-card border border-border/50 rounded-2xl p-5 shadow-sm shadow-black/4 dark:shadow-none space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={14} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">Location Details</span>
                <Badge variant="outline" className="text-[10px] font-normal border-border/60 text-muted-foreground ml-auto">
                  Powered by OpenStreetMap
                </Badge>
              </div>

              <div>
                <Label>Pickup Location</Label>
                <PlacesAutocomplete
                  value={pickupLocation}
                  onChange={(v) => {
                    setPickupLocation(v);
                    // Clear coords if user types manually
                    setPickupCoords(null);
                  }}
                  onSelect={(name, coords) => {
                    setPickupLocation(name);
                    setPickupCoords(coords);
                  }}
                  placeholder={`Search location, e.g. ${car.locationArea}`}
                  className={`${inputCls} pl-10`}
                />
                <div className="flex items-center justify-between mt-1 px-1">
                  <p className="text-[11px] text-muted-foreground">
                    Car listed at: {car.locationArea}, {car.locationDistrict}
                  </p>
                  {pickupCoords && pickupDistanceKm !== null && (
                    <span className="text-[11px] font-medium text-primary flex items-center gap-1">
                      <Navigation size={9} />
                      {pickupDistanceKm.toFixed(1)} km away
                    </span>
                  )}
                </div>
              </div>

              <div>
                <Label>Drop-off Location</Label>
                <PlacesAutocomplete
                  value={dropoffLocation}
                  onChange={(v) => {
                    setDropoffLocation(v);
                    setDropoffCoords(null);
                  }}
                  onSelect={(name, coords) => {
                    setDropoffLocation(name);
                    setDropoffCoords(coords);
                  }}
                  placeholder="Search drop-off location or same as pickup"
                  className={`${inputCls} pl-10`}
                />
                {dropoffCoords && dropoffDistanceKm !== null && (
                  <p className="text-[11px] font-medium text-primary flex items-center gap-1 mt-1 px-1">
                    <Navigation size={9} />
                    {dropoffDistanceKm.toFixed(1)} km from car location
                  </p>
                )}
              </div>
            </div>

            {/* Notes section */}
            <div className="bg-card border border-border/50 rounded-2xl p-5 shadow-sm shadow-black/4 dark:shadow-none space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <StickyNote size={14} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">Additional Notes</span>
                <Badge variant="outline" className="text-[10px] font-normal border-border/60 text-muted-foreground ml-auto">
                  Optional
                </Badge>
              </div>

              <div>
                <Label>Message to Owner</Label>
                <textarea
                  className="flex w-full rounded-xl border border-border/70 bg-background/60 px-4 py-3 text-sm text-foreground shadow-sm shadow-black/10 outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none min-h-[100px]"
                  placeholder="Any special requirements, questions about the car, preferred handover arrangements…"
                  value={pickupNote}
                  onChange={(e) => setPickupNote(e.target.value)}
                  maxLength={500}
                />
                <p className="text-[11px] text-muted-foreground mt-1 text-right">
                  {pickupNote.length}/500
                </p>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                <CircleAlert className="mt-0.5 size-4 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl text-sm"
              disabled={isPending || days < 1}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Submitting request…
                </>
              ) : (
                <>
                  <Tag size={15} className="mr-2" />
                  Submit Rental Request
                  <ChevronRight size={15} className="ml-1" />
                </>
              )}
            </Button>
            <p className="text-[11px] text-muted-foreground text-center -mt-2">
              You won&apos;t be charged until the owner approves your request.
            </p>
          </form>

          {/* ── Estimation sidebar ── */}
          <div className="lg:sticky lg:top-24 space-y-4">
            <EstimationPanel
              days={days}
              dailyRate={car.dailyRate}
              pickupDistanceKm={pickupDistanceKm}
              dropoffDistanceKm={dropoffDistanceKm}
            />

            {/* Highlights */}
            <div className="bg-secondary/30 border border-border/40 rounded-2xl p-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                What to expect
              </p>
              {[
                "Your request goes to the owner for review",
                "Owner confirms or rejects within 24 hours",
                "Delivery fee based on distance at ৳50/km",
                "Payment is arranged between you and the owner",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground leading-5">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
